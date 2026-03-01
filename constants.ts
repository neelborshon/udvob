
import { User, Video, Notification } from './types';

export const MOCK_USER: User = {
  name: "Ishraq Khan",
  email: "ishraq@example.com",
  avatar: null,
  bio: "Learning AI and Physics. Passionate about educational technology.",
};

export const MOCK_VIDEOS: Video[] = [
  {
    id: '1',
    title: "Introduction to Quantum Computing & AI",
    thumbnail: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2070&auto=format&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    duration: "12:45",
    author: "Dr. A. Rahim",
    views: "1.2M",
    uploadDate: "2 days ago",
    progress: 0.45
  },
  {
    id: '2',
    title: "Advanced Neural Networks in Bangla",
    thumbnail: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2065&auto=format&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    duration: "45:20",
    author: "Tech Udvob",
    views: "856K",
    uploadDate: "1 week ago",
    progress: 0
  },
  {
    id: '3',
    title: "Web Development Roadmap 2025",
    thumbnail: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=2031&auto=format&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    duration: "18:10",
    author: "Code Master",
    views: "2.1M",
    uploadDate: "3 weeks ago",
    progress: 0.9
  }
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: 1, type: 'update', title: 'New Course Available', message: 'The Advanced React Pattern course is now live.', time: '2h ago', read: false },
  { id: 2, type: 'social', title: 'New Comment', message: 'Sarah replied to your comment on "AI Basics".', time: '5h ago', read: false },
  { id: 3, type: 'system', title: 'Security Alert', message: 'New login detected from Dhaka, Bangladesh.', time: '1d ago', read: true },
];
