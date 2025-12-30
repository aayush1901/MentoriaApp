// src/data/mockSchedule.ts
import { ScheduledClass } from '../types/teacher';

export const MOCK_SCHEDULE: ScheduledClass[] = [
  {
    id: '101',
    topic: 'Linear Algebra Basics',
    teacherName: 'Aayush Singh',
    rating: 9.8,
    isFree: true,
    language: 'Hindi',
    startTime: 'Today, 4:00 PM',
    enrolledStudents: 45,
    isRecordingAllowed: true,
  },
  {
    id: '102',
    topic: 'JPSC Prep: History of Jharkhand',
    teacherName: 'Aayush Singh',
    rating: 9.7,
    isFree: false,
    language: 'Nagpuri',
    startTime: 'Tomorrow, 10:00 AM',
    enrolledStudents: 120,
    isRecordingAllowed: false,
  }
];