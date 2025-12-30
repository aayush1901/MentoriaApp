// src/screens/teacher/TeacherDashboard.tsx
import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { ScheduledClass } from '../../types/teacher';
// 1. IMPORT NAVIGATION HOOKS
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/navigation';
import { MOCK_SCHEDULE } from '../../data/mockSchedule';

export const TeacherDashboard = () => {
  // 2. INITIALIZE NAVIGATION
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mentor Console</Text>
        <Text style={styles.subtitle}>Manage your upcoming sessions</Text>
      </View>

      <FlatList
        data={MOCK_SCHEDULE}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.classCard}>
            <View style={styles.cardHeader}>
              <Text style={styles.topic}>{item.topic}</Text>
              <Text style={styles.time}>{item.startTime}</Text>
            </View>
            
            <View style={styles.statsRow}>
              <Text style={styles.statText}>👥 {item.enrolledStudents} Enrolled</Text>
              <Text style={styles.statText}>🌐 {item.language}</Text>
            </View>

            <View style={styles.actionRow}>
              <TouchableOpacity 
                style={[styles.btn, styles.startBtn]}
               
                onPress={() => navigation.navigate('Classroom', { 
                  roomId: item.id, 
                  role: 'teacher' 
                })}
              >
                <Text style={styles.btnText}>Start Live Session</Text>
              </TouchableOpacity>
              
              <View style={styles.recordIndicator}>
                <Text style={styles.recordText}>
                  {item.isRecordingAllowed ? "🔴 Recording Enabled" : "⚪ No Recording"}
                </Text>
              </View>
            </View>
          </View>
        )}
      />
    </View>
  );
};


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0fff4' }, // Light green for Teacher theme
  header: { padding: 25, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1b5e20' },
  subtitle: { color: '#666', marginTop: 4 },
  classCard: { backgroundColor: '#fff', margin: 16, borderRadius: 15, padding: 16, elevation: 4 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  topic: { fontSize: 18, fontWeight: 'bold', color: '#333', flex: 1 },
  time: { fontSize: 14, color: '#2e7d32', fontWeight: '600' },
  statsRow: { flexDirection: 'row', gap: 15, marginBottom: 15 },
  statText: { fontSize: 13, color: '#555' },
  actionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  btn: {
  borderRadius: 10,
  paddingVertical: 12,
  paddingHorizontal: 22,
  elevation: 2,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.15,
  shadowRadius: 3,
},

startBtn: {
  backgroundColor: '#2e7d32', // Matches teacher green
},

btnText: {
  color: '#ffffff',
  fontSize: 14,
  fontWeight: '600',
  letterSpacing: 0.3,
},
  recordIndicator: { padding: 5 },
  recordText: { fontSize: 11, color: '#888' }
});