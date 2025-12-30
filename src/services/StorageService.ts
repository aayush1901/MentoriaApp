// src/services/StorageService.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserRole } from '../types/navigation';

const ROLE_KEY = '@user_role';

export const saveUserRole = async (role: UserRole) => {
  try {
    await AsyncStorage.setItem(ROLE_KEY, role as string);
  } catch (e) {
    console.error("Failed to save role", e);
  }
};

export const getUserRole = async (): Promise<UserRole> => {
  try {
    const role = await AsyncStorage.getItem(ROLE_KEY);
    return role as UserRole;
  } catch (e) {
    return null;
  }
};