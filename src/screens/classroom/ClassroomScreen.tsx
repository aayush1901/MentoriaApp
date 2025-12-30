
import React, { useEffect, useRef, useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { RtcSurfaceView, ChannelProfileType, ClientRoleType, IRtcEngine } from 'react-native-agora';
import { initAgoraEngine, requestPermissions } from '../../services/AgoraService';
import { AGORA_APP_ID } from '@env';


export const ClassroomScreen = ({ route, navigation }: any) => {
  const { roomId, role } = route.params;
  const engine = useRef<IRtcEngine | null>(null);
  const [joined, setJoined] = useState(false);
  const [remoteUid, setRemoteUid] = useState<number>(0);

  useEffect(() => {
    const setup = async () => {
      await requestPermissions();
      engine.current = initAgoraEngine(AGORA_APP_ID);
      
      engine.current.registerEventHandler({
        onJoinChannelSuccess: () => setJoined(true),
        onUserJoined: (connection, uid) => setRemoteUid(uid),
        onUserOffline: () => setRemoteUid(0),
      });

      engine.current.enableVideo();
      engine.current.startPreview();

      engine.current.joinChannel("", roomId, 0, {
        channelProfile: ChannelProfileType.ChannelProfileCommunication,
        clientRoleType: role === 'teacher' ? ClientRoleType.ClientRoleBroadcaster : ClientRoleType.ClientRoleAudience,
      });
    };

    setup();
    return () => {
      engine.current?.leaveChannel();
      engine.current?.release();
    };
  }, []);

  return (
    <View style={styles.container}>
     
      {role === 'teacher' ? (
        <RtcSurfaceView style={styles.videoStage} canvas={{ uid: 0 }} />
      ) : (
        remoteUid !== 0 ? (
          <RtcSurfaceView style={styles.videoStage} canvas={{ uid: remoteUid }} />
        ) : (
          <View style={styles.waiting}><Text style={styles.text}>Waiting for Mentor...</Text></View>
        )
      )}

      <View style={styles.controls}>
        <TouchableOpacity style={styles.endBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.btnText}>Leave Class</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  videoStage: { flex: 1 },
  waiting: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { color: '#fff' },
  controls: { position: 'absolute', bottom: 40, width: '100%', alignItems: 'center' },
  endBtn: { backgroundColor: '#FF3B30', padding: 15, borderRadius: 30 },
  btnText: { color: '#fff', fontWeight: 'bold' }
});