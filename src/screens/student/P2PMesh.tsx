import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Image, Dimensions, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const { width } = Dimensions.get('window');

export const P2PMesh = () => {
  const [acceptedPeers, setAcceptedPeers] = useState([
    { id: '1', name: 'Aman', angle: 45 },   // Positioned at 45 degrees
    { id: '2', name: 'Rahul', angle: 135 }, // Positioned at 135 degrees
    { id: '3', name: 'Priya', angle: 270 }, // Positioned at 270 degrees
  ]);

  // Animation values for the radar ripples
  const ripple1 = useRef(new Animated.Value(0)).current;
  const ripple2 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const createAnimation = (animValue: Animated.Value, delay: number) => {
      return Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.parallel([
            Animated.timing(animValue, {
              toValue: 1,
              duration: 3000,
              useNativeDriver: true,
            }),
            Animated.timing(animValue, {
              toValue: 1, // Stay at full size
              duration: 0,
              useNativeDriver: true,
            })
          ])
        ])
      );
    };

    Animated.parallel([
      createAnimation(ripple1, 0),
      createAnimation(ripple2, 1500),
    ]).start();
  }, []);

  // Helper to calculate position on a circle
  const getPeerPosition = (angle: number, radius: number) => {
    const radian = (angle * Math.PI) / 180;
    const x = radius * Math.cos(radian);
    const y = radius * Math.sin(radian);
    return { transform: [{ translateX: x }, { translateY: y }] };
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nearby Peers</Text>
      <Text style={styles.subtitle}>{acceptedPeers.length} Students Connected</Text>

      <View style={styles.radarContainer}>
        {/* Radar Ripples */}
        {[ripple1, ripple2].map((anim, index) => (
          <Animated.View
            key={index}
            style={[
              styles.ripple,
              {
                transform: [{ scale: anim.interpolate({ inputRange: [0, 1], outputRange: [1, 4] }) }],
                opacity: anim.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0.6, 0.3, 0] }),
              },
            ]}
          />
        ))}

        {/* Center User (You) */}
        <View style={styles.centerUser}>
          <Image 
            source={{ uri: 'https://api.dicebear.com/7.x/avataaars/svg?seed=You' }} 
            style={styles.avatar} 
          />
          <View style={styles.youBadge}><Text style={styles.youText}>You</Text></View>
        </View>

        {/* Peers Around You */}
        {acceptedPeers.map((peer) => (
          <Animated.View 
            key={peer.id} 
            style={[styles.peerContainer, getPeerPosition(peer.angle, 120)]}
          >
            <View style={styles.peerAvatarWrapper}>
              <Image 
                source={{ uri: `https://api.dicebear.com/7.x/avataaars/svg?seed=${peer.name}` }} 
                style={styles.peerAvatar} 
              />
            </View>
            <Text style={styles.peerName}>{peer.name}</Text>
          </Animated.View>
        ))}
      </View>

      <TouchableOpacity style={styles.sendBtn}>
        <Ionicons name="send" size={20} color="#FFF" />
        <Text style={styles.sendText}>Send Content to All</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF', alignItems: 'center', paddingTop: 40 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#1A1A1A' },
  subtitle: { fontSize: 14, color: '#666', marginTop: 5 },
  radarContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: width,
  },
  ripple: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 1,
    borderColor: '#007AFF',
    backgroundColor: 'rgba(0, 122, 255, 0.1)',
  },
  centerUser: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
    zIndex: 10,
  },
  avatar: { width: 70, height: 70, borderRadius: 35 },
  youBadge: {
    position: 'absolute',
    bottom: -5,
    backgroundColor: '#007AFF',
    paddingHorizontal: 10,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#FFF'
  },
  youText: { color: '#FFF', fontSize: 10, fontWeight: 'bold' },
  peerContainer: {
    position: 'absolute',
    alignItems: 'center',
  },
  peerAvatarWrapper: {
    padding: 3,
    backgroundColor: '#FFF',
    borderRadius: 25,
    elevation: 5,
    borderWidth: 2,
    borderColor: '#38F9D7', // Green border for "Connected"
  },
  peerAvatar: { width: 40, height: 40, borderRadius: 20 },
  peerName: { fontSize: 12, color: '#333', marginTop: 5, fontWeight: '600' },
  sendBtn: {
    flexDirection: 'row',
    backgroundColor: '#007AFF',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 30,
    marginBottom: 50,
    alignItems: 'center',
    elevation: 5,
  },
  sendText: { color: '#FFF', fontWeight: 'bold', marginLeft: 10 }
});