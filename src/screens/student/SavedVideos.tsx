// src/screens/student/SavedVideos.tsx
import React, { useState } from 'react';
import { View, FlatList, StyleSheet, Text, Alert } from 'react-native';
import { SavedVideoCard } from '../../components/SavedVideoCard';
import { SavedVideo } from '../../types';

// Mock data for the local storage vault
const INITIAL_SAVED: SavedVideo[] = [
  {
    id: '1',
    topic: 'Discrete Mathematics',
    teacherName: 'Aayush Singh',
    rating: 9.5,
    isFree: true,
    language: 'Hindi',
    fileSize: '120 MB',
    downloadDate: '2025-12-28',
  }
];

export const SavedVideos = () => {
  const [savedItems, setSavedItems] = useState<SavedVideo[]>(INITIAL_SAVED);

  const removeVideo = (id: string) => {
    Alert.alert("Remove Video", "Are you sure you want to delete this from local storage?", [
      { text: "Cancel" },
      { text: "Delete", onPress: () => setSavedItems(prev => prev.filter(item => item.id !== id)) }
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Offline Vault</Text>
        <Text style={styles.subtitle}>{savedItems.length} Videos Saved</Text>
      </View>

      {savedItems.length > 0 ? (
        <FlatList
          data={savedItems}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <SavedVideoCard video={item} onDelete={removeVideo} />}
        />
      ) : (
        <View style={styles.empty}>
          <Text>No offline videos yet. Save lectures to watch without data!</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  header: { padding: 20, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#eee' },
  title: { fontSize: 22, fontWeight: 'bold' },
  subtitle: { color: '#666', fontSize: 14 },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 40 }
});