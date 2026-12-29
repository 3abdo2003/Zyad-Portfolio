import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DEFAULT_RECIPIENT = 'Zyadwz20033@gmail.com';
const PORT = Number(process.env.PORT || 3000);

interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

async function sendViaGmailSmtp(payload: ContactPayload, recipient: string): Promise<void> {
  const gmailUser = process.env.GMAIL_USER || recipient;
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;

  if (!gmailAppPassword) {
    throw new Error('GMAIL_APP_PASSWORD not configured');
  }

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
      user: gmailUser,
      pass: gmailAppPassword,
    },
    connectionTimeout: 7000,
    greetingTimeout: 7000,
    socketTimeout: 7000,
  });

  await transporter.sendMail({
    from: `"Portfolio Contact" <${gmailUser}>`,
    to: recipient,
    replyTo: `"${payload.name}" <${payload.email}>`,
    subject: `New Portfolio Inquiry from ${payload.name}`,
    text: `Name: ${payload.name}\nEmail: ${payload.email}\n\nMessage:\n${payload.message}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; color: #1a1a1a;">
        <h2 style="margin-bottom: 16px;">New Portfolio Inquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(payload.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(payload.email)}</p>
        <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
        <p style="white-space: pre-wrap;">${escapeHtml(payload.message)}</p>
      </div>
    `,
  });
}

async function sendViaResend(payload: ContactPayload, recipient: string): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error('RESEND_API_KEY not configured');
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: [recipient],
        reply_to: payload.email,
        subject: `New Portfolio Inquiry from ${payload.name}`,
        text: `Name: ${payload.name}\nEmail: ${payload.email}\n\nMessage:\n${payload.message}`,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Resend API error: ${response.status} ${errorText}`);
    }
  } finally {
    clearTimeout(timeoutId);
  }
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/contact/status', (_req, res) => {
    const configured = Boolean(
      process.env.GMAIL_APP_PASSWORD || process.env.RESEND_API_KEY
    );
    res.status(200).json({ configured });
  });

  app.post('/api/contact', async (req, res) => {
    const rawName = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const rawEmail = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
    const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

    if (!rawName || !rawEmail || !rawMessage) {
      res.status(400).json({ ok: false, error: 'Please fill in your name, email, and message.' });
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(rawEmail)) {
      res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
      return;
    }

    const recipient = process.env.CONTACT_RECIPIENT_EMAIL || DEFAULT_RECIPIENT;
    const payload: ContactPayload = {
      name: rawName,
      email: rawEmail,
      message: rawMessage,
    };

    const hasGmail = Boolean(process.env.GMAIL_APP_PASSWORD);
    const hasResend = Boolean(process.env.RESEND_API_KEY);

    if (!hasGmail && !hasResend) {
      res.status(200).json({
        ok: false,
        fallback: 'mailto',
        recipient,
      });
      return;
    }

    try {
      if (hasGmail) {
        await sendViaGmailSmtp(payload, recipient);
      } else {
        await sendViaResend(payload, recipient);
      }
      res.status(200).json({ ok: true, recipient });
    } catch (error) {
      console.error('Contact email send failed:', error);
      res.status(502).json({
        ok: false,
        fallback: 'mailto',
        recipient,
        error: 'Unable to send email automatically right now.',
      });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
