// src/screens/teacher/TeamManagement.tsx
import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { TeacherTeam } from '../../types/teacher';

const MOCK_TEAMS: TeacherTeam[] = [
  {
    id: 't1',
    teamName: 'Red Hat Pirates Academy',
    members: ['Aayush Singh', 'Snehal Joshi'],
    targetExam: 'JPSC',
    isPaid: false,
    requirementStatus: 'Open',
  }
];

export const TeamManagement = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Mini-Institute</Text>
        <TouchableOpacity style={styles.createBtn}>
          <Text style={styles.createBtnText}>+ Form New Team</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={MOCK_TEAMS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.teamCard}>
            <Text style={styles.teamName}>{item.teamName}</Text>
            <Text style={styles.examTag}>Focus: {item.targetExam}</Text>
            
            <View style={styles.memberList}>
              <Text style={styles.memberLabel}>Collaborators:</Text>
              <Text style={styles.memberText}>{item.members.join(', ')}</Text>
            </View>

            <View style={styles.footer}>
              <Text style={styles.status}>
                Hiring Status: <Text style={{fontWeight: 'bold'}}>{item.requirementStatus}</Text>
              </Text>
              <View style={styles.typeBadge}>
                <Text style={styles.typeText}>{item.isPaid ? 'PAID BATCH' : 'FREE BATCH'}</Text>
              </View>
            </View>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0fff4' },
  header: { padding: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff' },
  title: { fontSize: 20, fontWeight: 'bold', color: '#1b5e20' },
  createBtn: { backgroundColor: '#1b5e20', padding: 8, borderRadius: 6 },
  createBtnText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  teamCard: { backgroundColor: '#fff', margin: 15, padding: 16, borderRadius: 12, elevation: 3 },
  teamName: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  examTag: { color: '#007AFF', fontSize: 13, marginTop: 4 },
  memberList: { marginTop: 12, padding: 8, backgroundColor: '#f9f9f9', borderRadius: 6 },
  memberLabel: { fontSize: 12, color: '#888' },
  memberText: { fontSize: 14, color: '#444' },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 15 },
  status: { fontSize: 12, color: '#666' },
  typeBadge: { backgroundColor: '#e8f5e9', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 },
  typeText: { color: '#2e7d32', fontSize: 10, fontWeight: 'bold' }
});