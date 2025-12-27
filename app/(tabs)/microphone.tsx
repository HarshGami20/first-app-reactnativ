import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, SafeAreaView, useColorScheme } from 'react-native';
import { Audio } from 'expo-av';
import { ScreenHeader } from '@/components/screen-header';
import { Colors } from '@/constants/theme';

export default function MicrophoneScreen() {
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [permissionResponse, setPermissionResponse] = useState<Audio.PermissionResponse | null>(null);
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  useEffect(() => {
    requestPermission();
  }, []);

  async function requestPermission() {
    const response = await Audio.requestPermissionsAsync();
    setPermissionResponse(response);
  }

  async function startRecording() {
    try {
      if (!permissionResponse || permissionResponse.status !== 'granted') {
        await requestPermission();
        if (!permissionResponse || permissionResponse.status !== 'granted') {
          return;
        }
      }
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );
      setRecording(recording);
      setIsRecording(true);
    } catch (err) {
      console.error('Failed to start recording', err);
    }
  }

  async function stopRecording() {
    if (!recording) return;
    
    setIsRecording(false);
    await recording.stopAndUnloadAsync();
    const uri = recording.getURI();
    setRecording(null);
  }

  if (!permissionResponse) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
        <ScreenHeader title="Microphone" colorScheme={colorScheme ?? 'light' as 'light' | 'dark'} />
        <View style={styles.centerContent}>
          <Text style={[styles.text, { color: theme.text }]}>Requesting microphone permission...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (permissionResponse.status !== 'granted') {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
        <ScreenHeader title="Microphone" colorScheme={colorScheme ?? 'light' as 'light' | 'dark'} />
        <View style={styles.centerContent}>
          <Text style={[styles.text, { color: theme.text }]}>Microphone permission is required</Text>
          <TouchableOpacity 
            style={[styles.button, { backgroundColor: theme.orange }]} 
            onPress={requestPermission}
          >
            <Text style={styles.buttonText}>Grant Permission</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScreenHeader title="Microphone" colorScheme={colorScheme ?? 'light' as 'light' | 'dark'} />
      <View style={styles.centerContent}>
        <Text style={[styles.status, { color: theme.text }]}>
          {isRecording ? 'Recording...' : 'Ready to record'}
        </Text>
        <TouchableOpacity
          style={[
            styles.recordButton,
            { backgroundColor: isRecording ? '#ff4444' : theme.orange }
          ]}
          onPress={isRecording ? stopRecording : startRecording}
        >
          <Text style={styles.buttonText}>
            {isRecording ? 'Stop Recording' : 'Start Recording'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  status: {
    fontSize: 18,
    marginBottom: 40,
  },
  recordButton: {
    padding: 20,
    borderRadius: 50,
    minWidth: 200,
    alignItems: 'center',
  },
  button: {
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  text: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
  },
});
