import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useRoute } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { Platform, View, useColorScheme } from 'react-native';
import { useSafeAreaInsets, SafeAreaProvider } from 'react-native-safe-area-context';
import 'react-native-reanimated';
import './global.css';

import { HapticTab } from './components/haptic-tab';
import { IconSymbol } from './components/ui/icon-symbol';
import { ScreenHeader } from './components/screen-header';
import { Colors } from './constants/theme';

// Import screens
import CameraScreen from './screens/CameraScreen';
import MicrophoneScreen from './screens/MicrophoneScreen';
import FilesScreen from './screens/FilesScreen';
import ImagesScreen from './screens/ImagesScreen';
import ContactsScreen from './screens/ContactsScreen';
import CallLogsScreen from './screens/CallLogsScreen';

const Tab = createBottomTabNavigator();

// Wrapper component to add persistent header and handle content padding
function ScreenWrapper({ children }) {
  const route = useRoute();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];
  const insets = useSafeAreaInsets();
  
  // Map route names to display titles
  const titleMap = {
    Camera: 'Camera',
    Microphone: 'Microphone',
    Files: 'Files',
    Images: 'Images',
    Contacts: 'Contacts',
    CallLogs: 'Call Logs',
  };

  const screenTitle = titleMap[route.name] || route.name;
  const tabBarHeight = Platform.OS === 'ios' ? 88 : 70;

  return (
    <View 
      className="flex-1" 
      style={{ 
        backgroundColor: theme.background,
        paddingTop: insets.top, // Add padding for status bar
      }}
    >
      <ScreenHeader title={screenTitle} colorScheme={colorScheme ?? 'light'} />
      <View 
        className="flex-1" 
        style={{ 
          paddingBottom: tabBarHeight + insets.bottom + 20, // Add padding for tab bar and safe area
        }}
      >
        {children}
      </View>
    </View>
  );
}

// Wrapper for each screen
function createScreenWrapper(ScreenComponent) {
  return function WrappedScreen() {
    return (
      <ScreenWrapper>
        <ScreenComponent />
      </ScreenWrapper>
    );
  };
}

export default function App() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  return (
    <SafeAreaProvider>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <NavigationContainer>
          <View className="flex-1" style={{ backgroundColor: theme.background }}>
          <Tab.Navigator
            initialRouteName="Camera"
            screenOptions={{
              headerShown: false,
              tabBarButton: HapticTab,
              tabBarActiveTintColor: theme.orange,
              tabBarInactiveTintColor: '#FFFFFF',
              tabBarShowLabel: false,
              tabBarStyle: {
                backgroundColor: '#211D1C',
                borderRadius: 100,
                margin: 10,
                paddingTop: 10,
                borderTopWidth: 0,
                elevation: 0,
                shadowOpacity: 0,
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: Platform.OS === 'ios' ? 88 : 70,
                paddingBottom: Platform.OS === 'ios' ? 34 : 10,
              },
              tabBarIconStyle: {
                marginTop: 4,
              },
            }}>
            <Tab.Screen
              name="Camera"
              component={createScreenWrapper(CameraScreen)}
              options={{
                tabBarIcon: ({ color, focused }) => (
                  <IconSymbol 
                    size={28} 
                    name="photo-camera" 
                    color={focused ? color : '#FFFFFF'} 
                  />
                ),
              }}
            />
            <Tab.Screen
              name="Microphone"
              component={createScreenWrapper(MicrophoneScreen)}
              options={{
                tabBarIcon: ({ color, focused }) => (
                  <IconSymbol 
                    size={28} 
                    name="mic.fill" 
                    color={focused ? color : '#FFFFFF'} 
                  />
                ),
              }}
            />
            <Tab.Screen
              name="Files"
              component={createScreenWrapper(FilesScreen)}
              options={{
                tabBarIcon: ({ color, focused }) => (
                  <IconSymbol 
                    size={28} 
                    name="folder.fill" 
                    color={focused ? color : '#FFFFFF'} 
                  />
                ),
              }}
            />
            <Tab.Screen
              name="Images"
              component={createScreenWrapper(ImagesScreen)}
              options={{
                tabBarIcon: ({ color, focused }) => (
                  <IconSymbol 
                    size={28} 
                    name="photo.fill" 
                    color={focused ? color : '#FFFFFF'} 
                  />
                ),
              }}
            />
            <Tab.Screen
              name="Contacts"
              component={createScreenWrapper(ContactsScreen)}
              options={{
                tabBarIcon: ({ color, focused }) => (
                  <IconSymbol 
                    size={28} 
                    name="person.2.fill" 
                    color={focused ? color : '#FFFFFF'} 
                  />
                ),
              }}
            />
            <Tab.Screen
              name="CallLogs"
              component={createScreenWrapper(CallLogsScreen)}
              options={{
                tabBarIcon: ({ color, focused }) => (
                  <IconSymbol 
                    size={28} 
                    name="phone" 
                    color={focused ? color : '#FFFFFF'} 
                  />
                ),
              }}
            />
          </Tab.Navigator>
        </View>
      </NavigationContainer>
      <StatusBar style="light" />
    </ThemeProvider>
    </SafeAreaProvider>
  );
}

  