import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, useColorScheme } from 'react-native';
import { Audio } from 'expo-av';
import { Colors } from '../constants/theme';

export default function MicrophoneScreen() {
  const [recording, setRecording] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [permissionResponse, setPermissionResponse] = useState(null);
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
      <View className="flex-1 justify-center items-center p-5">
        <Text className="text-lg text-center mb-5" style={{ color: theme.text }}>Requesting microphone permission...</Text>
      </View>
    );
  }

  if (permissionResponse.status !== 'granted') {
    return (
      <View className="flex-1 justify-center items-center p-5">
        <Text className="text-lg text-center mb-5" style={{ color: theme.text }}>Microphone permission is required</Text>
        <TouchableOpacity 
          className="p-4 rounded-lg items-center mt-5"
          style={{ backgroundColor: theme.orange }} 
          onPress={requestPermission}
        >
          <Text className="text-base font-bold text-white">Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View className="flex-1 justify-center items-center p-5">
      <Text className="text-lg mb-10" style={{ color: theme.text }}>
        {isRecording ? 'Recording...' : 'Ready to record'}
      </Text>
      <TouchableOpacity
        className="py-5 rounded-full min-w-[200px] items-center"
        style={{ backgroundColor: isRecording ? '#ff4444' : theme.orange }}
        onPress={isRecording ? stopRecording : startRecording}
      >
        <Text className="text-lg font-bold text-white">
          {isRecording ? 'Stop Recording' : 'Start Recording'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

