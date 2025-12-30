// src/types/teacher.ts
import { Lecture } from './index';

export interface ScheduledClass extends Lecture {
  startTime: string;
  enrolledStudents: number;
  isRecordingAllowed: boolean;
}

export interface TeacherTeam {
  id: string;
  teamName: string; // e.g., "Ranchi JPSC Cracker Team"
  members: string[]; // List of teacher names
  targetExam: 'JEE' | 'NEET' | 'JPSC' | 'General';
  isPaid: boolean;
  requirementStatus: 'Open' | 'Closed'; // For hiring other teachers
}


export interface StudentRequest {
  id: string;
  studentName: string;
  topicNeeded: string;
  language: string; // e.g., "Santhali" or "Nagpuri"
  urgency: 'Normal' | 'High';
  postedDate: string;
}