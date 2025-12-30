// src/screens/onboarding/RoleSelector.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { UserRole } from '../../types/navigation';

interface RoleSelectorProps {
  onSelectRole: (role: UserRole) => void;
}

const { width } = Dimensions.get('window');

const RoleSelector: React.FC<RoleSelectorProps> = ({ onSelectRole }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mentoria</Text>
      <Text style={styles.subtitle}>Democratizing Education </Text>
      
      <View style={styles.cardContainer}>
        <TouchableOpacity 
          style={styles.card} 
          onPress={() => onSelectRole('student')}
        >
          <Text style={styles.emoji}>🎓</Text>
          <Text style={styles.cardText}>I am a Student</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.card, styles.teacherCard]} 
          onPress={() => onSelectRole('teacher')}
        >
          <Text style={styles.emoji}>👨‍🏫</Text>
          <Text style={styles.cardText}>I am a Teacher</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0E21', justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 32, fontWeight: 'bold', color: '#fff', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#8E8E93', marginBottom: 40 },
  cardContainer: { width: '100%', paddingHorizontal: 20 },
  card: { 
    backgroundColor: '#1D1E33', 
    padding: 30, 
    borderRadius: 15, 
    marginBottom: 20, 
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#4C4F5E'
  },
  teacherCard: { borderColor: '#007AFF' },
  emoji: { fontSize: 40, marginBottom: 10 },
  cardText: { color: '#fff', fontSize: 18, fontWeight: '600' }
});

export default RoleSelector;