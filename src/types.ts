export interface StoryboardFrame {
  id: string;
  title: string;
  imageUrl: string;
  note: string;
}

export interface GalleryImage {
  src: string;
  title?: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  duration?: string;
  coverImage: string;
  hoverVideoUrl?: string;
  fullVideoUrl?: string;
  description?: string;
  storyboards?: StoryboardFrame[];
  galleryImages?: GalleryImage[];
  awards?: string[];
}

export interface SocialLink {
  id: string;
  name: string;
  url: string;
  icon: string;
}

export type SectionId = 'work' | 'about' | 'contact';
