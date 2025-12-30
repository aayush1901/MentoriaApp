export interface Lecture {
  id: string;
  topic: string;
  teacherName: string;
  organization?: string;
  rating: number; // Out of 10 
  isFree: boolean;
  language: string; // Native language match [cite: 56, 76]
}

export interface SavedVideo extends Lecture {
  fileSize: string; // e.g., "45 MB"
  downloadDate: string;
}

// src/types/index.ts
export interface StudentProfile {
  name: string;
  email: string;
  phone: string;
  nativeLanguage: string;
  interests: string[];
  lecturesWatched: number;
  impactPoints: number; // For the "Social Impact" gamification 
}