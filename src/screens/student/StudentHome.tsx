import React from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import { LectureCard } from '../../components/LectureCard';
import { MOCK_LECTURES } from '../../data/mockLectures';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/navigation';
import { SmartRecommendationFeed } from '../../components/SmartRecommendationFeed';

export const StudentHome = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <View>
      <SmartRecommendationFeed/>
      <Text style = {styles.headerTitle}>
        Ongoing Sessions
      </Text>
    <FlatList
      data={MOCK_LECTURES}
      renderItem={({ item }) => (
        <LectureCard 
          lecture={item} 
          onPress={() => {
            if (item.isFree) {
              navigation.navigate('Classroom', { 
                roomId: item.id, 
                role: 'student' 
              });
            } else {
              alert("Enrollment required for paid sessions.");
            }
          }} 
        />
      )}
    />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', paddingTop: 20 },
  headerTitle: { fontSize: 22, fontWeight: 'bold', marginLeft: 16, marginBottom: 10 }
});