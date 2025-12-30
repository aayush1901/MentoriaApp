// src/types/navigation.ts
export type UserRole = 'student' | 'teacher' | null;

export type RootStackParamList = {
  Onboarding: undefined;
  MainTabs: { role: UserRole };
  Classroom: { roomId: string; role: UserRole };
};