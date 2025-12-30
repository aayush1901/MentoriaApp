// src/services/RecommendationEngine.ts
import { Lecture } from '../types';
import { StudentProfile } from '../types';

export const getSmartRecommendations = (
  allLectures: Lecture[],
  studentProfile: StudentProfile
): Lecture[] => {
  return allLectures
    .map(lecture => {
      let score = 0;

    
      if (lecture.language === studentProfile.nativeLanguage) {
        score += 50;
      }

 
      if (studentProfile.interests.includes(lecture.topic)) {
        score += 30;
      }

     
      score += lecture.rating * 2;

      return { ...lecture, matchScore: score };
    })
    .sort((a: any, b: any) => b.matchScore - a.matchScore);
};