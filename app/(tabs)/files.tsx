import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, SafeAreaView, useColorScheme } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { ScreenHeader } from '@/components/screen-header';
import { Colors } from '@/constants/theme';
import { DocumentPickerSuccessResult } from 'expo-document-picker';

export default function FilesScreen() {
  const [files, setFiles] = useState<DocumentPicker.DocumentPickerResult[]>([]);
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
        setFiles(prev => [...prev, ...result.assets.map(asset => ({ canceled: false, assets: [asset] })) as DocumentPickerSuccessResult[]]);
      } 
    } catch (err) {
      console.error('Error picking documents', err);
    } 
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
      <ScreenHeader title="Files" showNewButton onNewPress={pickDocument} colorScheme={colorScheme ?? 'light' as 'light' | 'dark'} />
      <View  style={{ gap : 15 , padding : 20 , paddingBottom : 10 ,height : 100}}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: theme.orange }]}
          onPress={pickDocument}
        >
          <Text style={styles.buttonText}>Pick a File</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.button, { backgroundColor: theme.orange }]}
          onPress={pickMultipleDocuments}
        >
          <Text style={styles.buttonText}>Pick Multiple Files</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.filesList}>
        {files.length === 0 ? (
          <Text style={[styles.emptyText, { color: theme.text }]}>No files selected yet</Text>
        ) : (
          files.map((file, index) => {
            if (file.canceled) return null;
            const asset = file.assets[0];
            return (
              <View key={index} style={[styles.fileItem, { backgroundColor: theme.cardBg, borderColor: theme.cardBorder }]}>
                <Text style={[styles.fileName, { color: theme.text }]}>{asset.name}</Text>
                <Text style={[styles.fileSize, { color: theme.text, opacity: 0.7 }]}>
                  Size: {(asset.size ?? 0 / 1024).toFixed(2)} KB
                </Text>
                {asset.mimeType && (
                  <Text style={[styles.fileType, { color: theme.text, opacity: 0.5 }]}>Type: {asset.mimeType}</Text>
                )}
              </View>
            );
          })
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  buttonContainer: {
    gap: 15,
    padding: 20,
    paddingBottom: 10,
  },
  button: {
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  filesList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  fileItem: {
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
  },
  fileName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  fileSize: {
    fontSize: 14,
    marginBottom: 3,
  },
  fileType: {
    fontSize: 12,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    opacity: 0.6,
  },
});
