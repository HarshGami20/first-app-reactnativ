import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, useColorScheme } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Colors } from '../constants/theme';

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState('back');
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  useEffect(() => {
    if (permission && !permission.granted) {
      requestPermission();
    }
  }, [permission]);

  if (!permission) {
    return (
      <View className="flex-1 justify-center items-center p-5">
        <Text className="text-lg text-center mb-5" style={{ color: theme.text }}>Requesting camera permission...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View className="flex-1 justify-center items-center p-5">
        <Text className="text-lg text-center mb-5" style={{ color: theme.text }}>Camera permission is required</Text>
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

  function toggleCameraFacing() {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  }

  return (
    <View className="flex-1">
      <CameraView className="flex-1" facing={facing}>
        <View className="flex-1 flex-row bg-transparent m-16 justify-center items-end">
          <TouchableOpacity 
            className="p-4 rounded-lg items-center"
            style={{ backgroundColor: theme.orange }} 
            onPress={toggleCameraFacing}
          >
            <Text className="text-base font-bold text-white">Flip Camera</Text>
          </TouchableOpacity>
        </View>
      </CameraView>
    </View>
  );
}

