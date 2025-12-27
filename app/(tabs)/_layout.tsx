import { Tabs } from 'expo-router';
import React from 'react';
import { Platform, StyleSheet } from 'react-native';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light']; // Always use dark theme for tab bar

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarActiveTintColor: theme.orange,
        tabBarInactiveTintColor: '#FFFFFF',
        tabBarShowLabel: false, // Hide labels - icon only
        tabBarStyle: [
          styles.tabBarBase,
          Platform.OS === 'ios' ? styles.tabBarIOS : styles.tabBarAndroid,
        ],
        tabBarIconStyle: styles.tabBarIcon,
      }}>
      <Tabs.Screen
        name="camera"
        options={{
          title: 'Camera',
          tabBarIcon: ({ color, focused }) => (
            <IconSymbol 
              size={28} 
              name="photo-camera" 
              color={focused ? color : '#FFFFFF'} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="microphone"
        options={{
          title: 'Microphone',
          tabBarIcon: ({ color, focused }) => (
            <IconSymbol 
              size={28} 
              name="mic.fill" 
              color={focused ? color : '#FFFFFF'} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="files"
        options={{
          title: 'Files',
          tabBarIcon: ({ color, focused }) => (
            <IconSymbol 
              size={28} 
              name="folder.fill" 
              color={focused ? color : '#FFFFFF'} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="images"
        options={{
          title: 'Images',
          tabBarIcon: ({ color, focused }) => (
            <IconSymbol 
              size={28} 
              name="photo.fill" 
              color={focused ? color : '#FFFFFF'} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="contacts"
        options={{
          title: 'Contacts',
          tabBarIcon: ({ color, focused }) => (
            <IconSymbol 
              size={28} 
              name="person.2.fill" 
              color={focused ? color : '#FFFFFF'} 
            />
          ),
        }}
      />
      <Tabs.Screen
        name="call-logs"
        options={{
          title: 'Call Logs',
          tabBarIcon: ({ color, focused }) => (
            <IconSymbol 
              size={28} 
              name="phone" 
              color={focused ? color : '#FFFFFF'} 
            />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBarBase: {
    // Tailwind: bg-black m-2.5 pt-2.5 border-t-0 absolute
    backgroundColor: '#211D1C', // bg-black
    borderRadius: 100,
    margin: 10, // m-2.5
    paddingTop: 10, // pt-2.5
    borderTopWidth: 0, // border-t-0
    elevation: 0, // Android shadow removal
    shadowOpacity: 0, // iOS shadow removal
    position: 'absolute', // absolute
  },
  tabBarIOS: {
    // Tailwind: h-[88px] pb-[34px]
    height: 88,
    paddingBottom: 34,
  },
  tabBarAndroid: {
    // Tailwind: h-[70px] pb-2.5
    height: 70,
    paddingBottom: 10, // pb-2.5
  },
  tabBarIcon: {
    // Tailwind: mt-1
    marginTop: 4, // mt-1
  },
});
