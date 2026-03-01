
export interface User {
  name: string;
  email: string;
  avatar: string | null;
  bio: string;
}

export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  videoUrl: string;
  duration: string;
  author: string;
  views: string;
  uploadDate: string;
  progress: number;
}

export interface Notification {
  id: number;
  type: 'update' | 'social' | 'system';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export interface AppSettings {
  theme: 'dark' | 'light' | 'pitch_black';
  language: 'en' | 'bn';
  focusMode: boolean;
  dataSaver: boolean;
  devMode: boolean;
}
