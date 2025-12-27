import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView, Alert, useColorScheme } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Colors } from '../constants/theme';

export default function ImagesScreen() {
  const [images, setImages] = useState([]);
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  async function requestPermissions() {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Sorry, we need camera roll permissions to access images!');
      return false;
    }
    return true;
  }

  async function pickImage() {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled && result.assets[0]) {
        setImages(prev => [...prev, result.assets[0].uri]);
      }
    } catch (err) {
      console.error('Error picking image', err);
      Alert.alert('Error', 'Failed to pick image');
    }
  }

  async function takePhoto() {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Sorry, we need camera permissions to take photos!');
      return;
    }

    try {
      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled && result.assets[0]) {
        setImages(prev => [...prev, result.assets[0].uri]);
      }
    } catch (err) {
      console.error('Error taking photo', err);
      Alert.alert('Error', 'Failed to take photo');
    }
  }

  async function pickMultipleImages() {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsMultipleSelection: true,
        quality: 1,
      });

      if (!result.canceled) {
        const newImages = result.assets.map(asset => asset.uri);
        setImages(prev => [...prev, ...newImages]);
      }
    } catch (err) {
      console.error('Error picking images', err);
      Alert.alert('Error', 'Failed to pick images');
    }
  }

  return (
    <View className="flex-1">
      <View className="gap-4 p-5 pb-2.5">
        <TouchableOpacity
          className="p-4 rounded-lg items-center"
          style={{ backgroundColor: theme.orange }}
          onPress={pickImage}
        >
          <Text className="text-base font-bold text-white">Pick Image</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          className="p-4 rounded-lg items-center"
          style={{ backgroundColor: theme.orange }}
          onPress={takePhoto}
        >
          <Text className="text-base font-bold text-white">Take Photo</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          className="p-4 rounded-lg items-center"
          style={{ backgroundColor: theme.orange }}
          onPress={pickMultipleImages}
        >
          <Text className="text-base font-bold text-white">Pick Multiple</Text>
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1 px-5">
        {images.length === 0 ? (
          <Text className="text-center mt-10 text-base opacity-60" style={{ color: theme.text }}>No images selected yet</Text>
        ) : (
          images.map((uri, index) => (
            <Image key={index} source={{ uri }} className="w-full h-[300px] rounded-xl mb-4" style={{ resizeMode: 'cover' }} />
          ))
        )}
      </ScrollView>
    </View>
  );
}

