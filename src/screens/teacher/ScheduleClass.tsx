// src/screens/teacher/ScheduleClass.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Switch } from 'react-native';

export const ScheduleClass = () => {
  const [topic, setTopic] = useState('');
  const [isRecordingEnabled, setIsRecordingEnabled] = useState(false);

  const handleSchedule = () => {
    // This will connect to Firebase in Module E [cite: 136]
    console.log(`Scheduling ${topic}. Recording: ${isRecordingEnabled}`);
    alert("Class Scheduled Locally!");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Lecture Topic</Text>
      <TextInput 
        style={styles.input} 
        placeholder="e.g. Physics in Nagpuri [cite: 228]" 
        onChangeText={setTopic}
      />

      <View style={styles.row}>
        <Text style={styles.label}>Allow Student Recording? </Text>
        <Switch 
          value={isRecordingEnabled} 
          onValueChange={setIsRecordingEnabled} 
        />
      </View>

      <Button title="Schedule Class" onPress={handleSchedule} color="#34C759" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  label: { fontSize: 16, fontWeight: 'bold', marginTop: 20, marginBottom: 10 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 20 }
});