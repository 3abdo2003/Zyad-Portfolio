import React, { useState, useEffect } from 'react';
import { Send, Check, Mail, Loader2 } from 'lucide-react';
import { DESIGNER_INFO } from '../data/projectsData';

export const ContactSection: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [serverEmailReady, setServerEmailReady] = useState<boolean | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  useEffect(() => {
    fetch('/api/contact/status')
      .then((res) => res.json())
      .then((data) => setServerEmailReady(Boolean(data?.configured)))
      .catch(() => setServerEmailReady(false));
  }, []);

  const buildMailtoUrl = (data: typeof formData) =>
    `mailto:${DESIGNER_INFO.email}?subject=${encodeURIComponent(
      `Portfolio Inquiry from ${data.name.trim()}`
    )}&body=${encodeURIComponent(
      `Name: ${data.name.trim()}\nEmail: ${data.email.trim()}\n\n${data.message.trim()}`
    )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim() || isSending) {
      return;
    }

    setErrorMessage(null);

    // If server SMTP/API key is not configured, open mail client synchronously on user gesture
    if (serverEmailReady === false) {
      window.location.href = buildMailtoUrl(formData);
      setFormSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      return;
    }

    setIsSending(true);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 8000);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
        }),
        signal: controller.signal,
      });

      const result = await response.json().catch(() => null);

      if (response.ok && result?.ok) {
        setFormSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
        return;
      }

      if (result?.fallback === 'mailto') {
        window.location.href = buildMailtoUrl(formData);
        setFormSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
        return;
      }

      throw new Error(result?.error || 'Could not send message');
    } catch {
      setErrorMessage(`Could not send message automatically. Please email ${DESIGNER_INFO.email}.`);
    } finally {
      window.clearTimeout(timeoutId);
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full scroll-mt-20">
      {/* Section Header */}
      <div className="mb-12 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center space-x-2 text-black font-mono text-xs tracking-[0.2em] font-bold mb-2">
          <Mail className="w-4 h-4 text-black" />
          <span>Start a Project</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#1a1a1a]">
          Get in Touch
        </h2>
      </div>

      {/* Contact Form */}
      <div className="max-w-3xl mx-auto bg-white p-8 sm:p-10 rounded-lg border border-gray-200 shadow-sm">
        {formSubmitted ? (
          <div className="py-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-lg bg-black text-white flex items-center justify-center mx-auto">
              <Check className="w-8 h-8" />
            </div>
            <h4 className="text-2xl font-bold text-gray-900">Message Sent!</h4>
            <p className="text-gray-600 text-sm max-w-md mx-auto">
              Thank you for reaching out. Your message is headed to {DESIGNER_INFO.email}.
            </p>
            <button
              type="button"
              onClick={() => setFormSubmitted(false)}
              className="mt-2 px-5 py-2.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-xs font-bold uppercase tracking-wider text-gray-800 transition-colors cursor-pointer"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sarah Jenkins"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-lg px-4 py-3 focus:outline-none focus:border-black focus:bg-white transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="sarah@studio.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-lg px-4 py-3 focus:outline-none focus:border-black focus:bg-white transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                Message *
              </label>
              <textarea
                rows={5}
                required
                placeholder="Write your message here..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-lg px-4 py-3 focus:outline-none focus:border-black focus:bg-white transition-colors resize-none"
              />
            </div>

            {errorMessage && (
              <p className="text-xs text-red-600">{errorMessage}</p>
            )}

            <button
              id="contact-submit-btn"
              type="submit"
              disabled={isSending}
              className="w-full py-3.5 rounded-lg bg-black text-white font-bold text-xs uppercase tracking-wider hover:bg-neutral-800 disabled:opacity-60 shadow-sm transition-all cursor-pointer flex items-center justify-center space-x-2"
            >
              {isSending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </section>
  );
};
