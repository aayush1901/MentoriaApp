import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';

export const TeacherProfileInfo = () => {
  return (
    <ScrollView style={styles.container}>
      
      {/* 1. Profile Section */}
      <View style={styles.profileHeader}>
        <View style={styles.avatarShadow}>
          <Image 
            source={{ uri: 'https://api.dicebear.com/7.x/avataaars/svg?seed=TeacherAayush' }} 
            style={styles.avatar} 
          />
        </View>
        <Text style={styles.teacherName}>Aayush Singh</Text>
        <Text style={styles.specialization}>Mathematics & JPSC Mentor</Text>
        
        <TouchableOpacity style={styles.editBtn}>
          <Text style={styles.editBtnText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      {/* 2. Stats Dashboard (Clean Card) */}
      <View style={styles.statsCard}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>1,250</Text>
          <Text style={styles.statLabel}>Students</Text>
        </View>
        
        <View style={[styles.statBox, styles.middleStat]}>
          <Text style={styles.impactNumber}>450</Text>
          <Text style={styles.statLabel}>Impact Points</Text>
        </View>

        <View style={styles.statBox}>
          <Text style={styles.statNumber}>9.8</Text>
          <Text style={styles.statLabel}>Rating</Text>
        </View>
      </View>

      {/* 3. Details Section */}
      <View style={styles.detailsSection}>
        <Text style={styles.sectionTitle}>Teaching Languages</Text>
        <View style={styles.badgeRow}>
          {['Hindi', 'Nagpuri', 'English'].map((lang) => (
            <View key={lang} style={styles.langBadge}>
              <Text style={styles.langText}>{lang}</Text>
            </View>
          ))}
        </View>

        <Text style={[styles.sectionTitle, { marginTop: 25 }]}>Biography</Text>
        <Text style={styles.bioText}>
          Dedicated educator focusing on competitive exams and foundational mathematics. 
          Bridging the gap for students in Jharkhand through native language instruction.
        </Text>

        <TouchableOpacity style={styles.logoutBtn}>
          <Text style={styles.logoutText}>Logout from Console</Text>
        </TouchableOpacity>
      </View>

    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF', // Pure White
    padding: 20,
  },
  profileHeader: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30,
  },
  avatarShadow: {
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    borderRadius: 60,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#F0F2F5',
  },
  teacherName: {
    color: '#1A1A1A', // Deep Black/Navy
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 15,
  },
  specialization: {
    color: '#666666',
    fontSize: 14,
    marginTop: 4,
  },
  editBtn: {
    marginTop: 15,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  editBtnText: {
    color: '#007AFF',
    fontWeight: '600',
    fontSize: 13,
  },
  statsCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    // Professional subtle shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F0F2F5',
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  middleStat: {
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: '#EEEEEE',
  },
  statNumber: {
    color: '#1A1A1A',
    fontSize: 18,
    fontWeight: 'bold',
  },
  impactNumber: {
    color: '#28A745', // Success Green
    fontSize: 18,
    fontWeight: 'bold',
  },
  statLabel: {
    color: '#888888',
    fontSize: 10,
    textTransform: 'uppercase',
    marginTop: 4,
  },
  detailsSection: {
    marginTop: 20,
    paddingBottom: 40,
  },
  sectionTitle: {
    color: '#1A1A1A',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  langBadge: {
    backgroundColor: '#F0F7FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  langText: {
    color: '#007AFF',
    fontWeight: '600',
    fontSize: 12,
  },
  bioText: {
    color: '#444444',
    fontSize: 14,
    lineHeight: 22,
  },
  logoutBtn: {
    marginTop: 40,
    alignItems: 'center',
  },
  logoutText: {
    color: '#FF3B30', // Danger Red
    fontWeight: '600',
  }
});