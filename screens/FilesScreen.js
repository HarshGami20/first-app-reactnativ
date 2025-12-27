import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, useColorScheme } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { Colors } from '../constants/theme';

export default function FilesScreen() {
  const [files, setFiles] = useState([]);
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  async function pickDocument() {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: '*/*',
        copyToCacheDirectory: true,
      });

      if (!result.canceled) {
        setFiles(prev => [...prev, result]);
      }
    } catch (err) {
      console.error('Error picking document', err);
    }
  }

  async function pickMultipleDocuments() {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: '*/*',
        multiple: true,
        copyToCacheDirectory: true,
      });

      if (!result.canceled) {
        setFiles(prev => [...prev, ...result.assets.map(asset => ({ canceled: false, assets: [asset] }))]);
      } 
    } catch (err) {
      console.error('Error picking documents', err);
    } 
  }

  return (
    <View className="flex-1">
      <View className="gap-4 p-5 pb-2.5">
        <TouchableOpacity
          className="p-4 rounded-lg items-center"
          style={{ backgroundColor: theme.orange }}
          onPress={pickDocument}
        >
          <Text className="text-base font-bold text-white">Pick a File</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          className="p-4 rounded-lg items-center"
          style={{ backgroundColor: theme.orange }}
          onPress={pickMultipleDocuments}
        >
          <Text className="text-base font-bold text-white">Pick Multiple Files</Text>
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1 px-5">
        {files.length === 0 ? (
          <Text className="text-center mt-10 text-base opacity-60" style={{ color: theme.text }}>No files selected yet</Text>
        ) : (
          files.map((file, index) => {
            if (file.canceled) return null;
            const asset = file.assets[0];
            return (
              <View key={index} className="p-4 rounded-xl mb-2.5 border" style={{ backgroundColor: theme.cardBg, borderColor: theme.cardBorder }}>
                <Text className="text-base font-bold mb-1" style={{ color: theme.text }}>{asset.name}</Text>
                <Text className="text-sm mb-1 opacity-70" style={{ color: theme.text }}>
                  Size: {(asset.size ?? 0 / 1024).toFixed(2)} KB
                </Text>
                {asset.mimeType && (
                  <Text className="text-xs opacity-50" style={{ color: theme.text }}>Type: {asset.mimeType}</Text>
                )}
              </View>
            );
          })
        )}
      </ScrollView>
    </View>
  );
}

