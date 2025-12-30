// src/screens/teacher/StudentRequests.tsx
import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { StudentRequest } from '../../types/teacher';

const MOCK_REQUESTS: StudentRequest[] = [
  {
    id: 'req1',
    studentName: 'Rohan M.',
    topicNeeded: 'Integration by Parts',
    language: 'Nagpuri',
    urgency: 'High',
    postedDate: '2 hours ago',
  },
  {
    id: 'req2',
    studentName: 'Anjali K.',
    topicNeeded: 'Laws of Motion',
    language: 'Santhali',
    urgency: 'Normal',
    postedDate: '5 hours ago',
  }
];

export const StudentRequests = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Community Demand</Text>
        <Text style={styles.subtitle}>Topics students are asking for</Text>
      </View>

      <FlatList
        data={MOCK_REQUESTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.requestCard}>
            <View style={styles.cardTop}>
              <Text style={styles.topic}>{item.topicNeeded}</Text>
              {item.urgency === 'High' && (
                <View style={styles.urgentBadge}>
                  <Text style={styles.urgentText}>URGENT</Text>
                </View>
              )}
            </View>

            <Text style={styles.details}>Requested by {item.studentName} in <Text style={styles.langText}>{item.language}</Text></Text>
            
            <View style={styles.footer}>
              <Text style={styles.date}>{item.postedDate}</Text>
              <TouchableOpacity 
                style={styles.acceptBtn}
                onPress={() => alert(`Creating a class for ${item.topicNeeded} in ${item.language}`)}
              >
                <Text style={styles.btnText}>Create Class</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0fff4' },
  header: { padding: 20, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#e8f5e9' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#1b5e20' },
  subtitle: { color: '#666', fontSize: 14 },
  requestCard: { backgroundColor: '#fff', marginHorizontal: 16, marginVertical: 8, padding: 16, borderRadius: 12, elevation: 2 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  topic: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  urgentBadge: { backgroundColor: '#ffebee', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 },
  urgentText: { color: '#d32f2f', fontSize: 10, fontWeight: 'bold' },
  details: { fontSize: 14, color: '#555' },
  langText: { color: '#007AFF', fontWeight: 'bold' },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 15 },
  date: { fontSize: 12, color: '#888' },
  acceptBtn: { backgroundColor: '#007AFF', paddingVertical: 8, paddingHorizontal: 15, borderRadius: 6 },
  btnText: { color: '#fff', fontSize: 12, fontWeight: 'bold' }
});