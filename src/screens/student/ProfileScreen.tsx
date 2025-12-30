// src/screens/student/ProfileScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { StudentProfile } from '../../types';

const MOCK_PROFILE: StudentProfile = {
  name: "Aayush Kumar",
  email: "aayush@ranchihacks.com",
  phone: "+91 9876543210",
  nativeLanguage: "Hindi (Nagpuri dialect)",
  interests: ["Mathematics", "Physics", "Computer Science"],
  lecturesWatched: 12,
  impactPoints: 450, // Social Impact Points 
};

export const ProfileScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatarPlaceholder}>
          <Text style={styles.avatarText}>AK</Text>
        </View>
        <Text style={styles.name}>{MOCK_PROFILE.name}</Text>
        <Text style={styles.subtext}>{MOCK_PROFILE.nativeLanguage}</Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{MOCK_PROFILE.lecturesWatched}</Text>
          <Text style={styles.statLabel}>Videos Seen</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={[styles.statValue, { color: '#34C759' }]}>{MOCK_PROFILE.impactPoints}</Text>
          <Text style={styles.statLabel}>Impact Pts</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Profile Details</Text>
        <DetailItem label="Email" value={MOCK_PROFILE.email} />
        <DetailItem label="Phone" value={MOCK_PROFILE.phone} />
        <DetailItem label="Preferred Language" value={MOCK_PROFILE.nativeLanguage} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Interests</Text>
        <View style={styles.tagContainer}>
          {MOCK_PROFILE.interests.map(item => (
            <View key={item} style={styles.tag}>
              <Text style={styles.tagText}>{item}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

const DetailItem = ({ label, value }: { label: string, value: string }) => (
  <View style={styles.detailItem}>
    <Text style={styles.detailLabel}>{label}</Text>
    <Text style={styles.detailValue}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  header: { alignItems: 'center', padding: 30, backgroundColor: '#fff' },
  avatarPlaceholder: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#007AFF', justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  name: { fontSize: 22, fontWeight: 'bold', marginTop: 10 },
  subtext: { color: '#666', marginTop: 4 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around', padding: 20 },
  statCard: { backgroundColor: '#fff', padding: 15, borderRadius: 12, alignItems: 'center', width: '45%', elevation: 2 },
  statValue: { fontSize: 20, fontWeight: 'bold' },
  statLabel: { color: '#888', fontSize: 12 },
  section: { padding: 20, backgroundColor: '#fff', marginTop: 10 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  detailItem: { marginBottom: 15 },
  detailLabel: { color: '#888', fontSize: 12 },
  detailValue: { fontSize: 16, color: '#333', marginTop: 2 },
  tagContainer: { flexDirection: 'row', flexWrap: 'wrap' },
  tag: { backgroundColor: '#e3f2fd', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, marginRight: 8, marginBottom: 8 },
  tagText: { color: '#007AFF', fontSize: 12 }
});