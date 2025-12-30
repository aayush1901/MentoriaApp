// src/components/SavedVideoCard.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SavedVideo } from '../types';

interface Props {
  video: SavedVideo;
  onDelete: (id: string) => void;
}

export const SavedVideoCard: React.FC<Props> = ({ video, onDelete }) => {
  return (
    <View style={styles.card}>
      <View style={styles.info}>
        <Text style={styles.topic}>{video.topic}</Text>
        <Text style={styles.details}>{video.teacherName} • {video.fileSize}</Text>
      </View>
      
      <View style={styles.actions}>
        <TouchableOpacity style={styles.playBtn}>
          <Text style={styles.btnText}>Play Offline</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onDelete(video.id)}>
          <Text style={styles.deleteText}>Remove</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginHorizontal: 16, marginVertical: 6, elevation: 2 },
  info: { marginBottom: 12 },
  topic: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  details: { fontSize: 13, color: '#666' },
  actions: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  playBtn: { backgroundColor: '#007AFF', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6 },
  btnText: { color: '#fff', fontWeight: 'bold' },
  deleteText: { color: '#FF3B30', fontSize: 12 }
});