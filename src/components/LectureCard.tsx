// src/components/LectureCard.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Lecture } from '../types';

interface Props {
  lecture: Lecture;
  onPress: () => void;
}

export const LectureCard: React.FC<Props> = ({ lecture, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.header}>
        <Text style={styles.topic}>{lecture.topic}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{lecture.isFree ? 'FREE' : 'PAID'}</Text>
        </View>
      </View>
      
      <Text style={styles.teacher}>By: {lecture.teacherName}</Text>
      {lecture.organization ? <Text style={styles.org}>{lecture.organization}</Text> : null}
      
      <View style={styles.footer}>
        <Text style={styles.rating}>⭐ {lecture.rating}/10</Text>
        <Text style={styles.lang}>{lecture.language}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    elevation: 3, // Shadow for Android
    shadowColor: '#000', // Shadow for iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
  },
  header: { flexDirection: 'row', justifyContent: 'space-between' },
  topic: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  badge: { backgroundColor: '#e8f5e9', padding: 4, borderRadius: 4 },
  badgeText: { color: '#2e7d32', fontSize: 10, fontWeight: 'bold' },
  teacher: { fontSize: 14, color: '#666', marginTop: 4 },
  org: { fontSize: 12, color: '#999', fontStyle: 'italic' },
  footer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 },
  rating: { fontWeight: 'bold', color: '#fbc02d' },
  lang: { color: '#007bff' }
});