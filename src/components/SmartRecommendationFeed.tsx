// src/components/SmartRecommendationFeed.tsx
import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { LectureCard } from './LectureCard';
import { MOCK_LECTURES } from '../data/mockLectures';
import { getSmartRecommendations } from '../services/RecommendationEngine';

const STUDENT_PREFS = {
  nativeLanguage: "Nagpuri",
  interests: ["Physics", "JPSC Prep"],
};

export const SmartRecommendationFeed = ({ navigation }: any) => {
  // Simulate ML processing
  const recommendedData = getSmartRecommendations(MOCK_LECTURES as any, STUDENT_PREFS as any);

  return (
    <View style={styles.container}>
      <View style={styles.mlHeader}>
        <Text style={styles.mlBadgeText}>✨ Powered by Mentoria-ML</Text>
      </View>
      
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={recommendedData.slice(0, 3)} // Show top 3 "Smart" picks
        renderItem={({ item }) => (
          <View style={{ width: 300 }}>
             <LectureCard 
                lecture={item} 
                onPress={() => navigation.navigate('Classroom', { roomId: item.id, role: 'student' })} 
             />
          </View>
        )}
        keyExtractor={(item) => `ml-${item.id}`}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginVertical: 15 },
  mlHeader: { 
    backgroundColor: '#F0F4FF', 
    paddingHorizontal: 12, 
    paddingVertical: 4, 
    alignSelf: 'flex-start',
    marginLeft: 16,
    borderRadius: 4,
    marginBottom: 8
  },
  mlBadgeText: { color: '#007AFF', fontSize: 10, fontWeight: 'bold', letterSpacing: 1 }
});