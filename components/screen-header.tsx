import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { IconSymbol } from './ui/icon-symbol';
import { Colors } from '@/constants/theme';

interface ScreenHeaderProps {
  title: string;
  showProfile?: boolean;
  showSecondaryTabs?: boolean;
  secondaryTabs?: Array<{ id: string; label: string }>;
  activeSecondaryTab?: string;
  onSecondaryTabPress?: (tabId: string) => void;
  showNewButton?: boolean;
  onNewPress?: () => void;
  colorScheme?: 'light' | 'dark';
}

export function ScreenHeader({
  title,
  showProfile = true,
  showSecondaryTabs = false,
  secondaryTabs = [],
  activeSecondaryTab,
  onSecondaryTabPress,
  showNewButton = false,
  onNewPress,
  colorScheme = 'light',
}: ScreenHeaderProps) {
  const theme = Colors[colorScheme];

  return (
    <View className='bg-white rounded-b-3xl p-4 border border-gray-200'>
      <View style={styles.topBar}>
        <Text className='text-2xl font-bold tracking-wide text-black'>{title}</Text>
        {showProfile && (
          <TouchableOpacity className='w-10 h-10 rounded-full justify-center items-center'>
            <IconSymbol name="profile" size={24} color={theme.text} />
          </TouchableOpacity>
        )}
      </View>

      {showSecondaryTabs && secondaryTabs.length > 0 && (
        <View style={styles.secondaryTabsContainer}>
          <View style={styles.secondaryTabs}>
            {secondaryTabs.map((tab) => (
              <TouchableOpacity
                key={tab.id}
                style={[
                  styles.secondaryTab,
                  activeSecondaryTab === tab.id && styles.secondaryTabActive,
                ]}
                onPress={() => onSecondaryTabPress?.(tab.id)}
              >
                <Text
                  style={[
                    styles.secondaryTabText,
                    { color: activeSecondaryTab === tab.id ? theme.orange : theme.text },
                  ]}
                >
                  {tab.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          {showNewButton && (
            <TouchableOpacity
              style={[styles.newButton, { backgroundColor: theme.orange }]}
              onPress={onNewPress}
            >
              <Text style={styles.newButtonText}>+ NEW</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
      {showNewButton && !showSecondaryTabs && (
        <View style={styles.newButtonContainer}>
          <TouchableOpacity
            style={[styles.newButton, { backgroundColor: theme.orange }]}
            onPress={onNewPress}
          >
            <Text style={styles.newButtonText}>+ NEW</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: Platform.OS === 'ios' ? 50 : 20,
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  secondaryTabsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  secondaryTabs: {
    flexDirection: 'row',
    gap: 24,
  },
  secondaryTab: {
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  secondaryTabActive: {
    borderBottomWidth: 2,
    borderBottomColor: Colors.dark.orange,
  },
  secondaryTabText: {
    fontSize: 16,
    fontWeight: '600',
  },
  newButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  newButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  newButtonContainer: {
    marginTop: 12,
    alignItems: 'flex-end',
  },
});

