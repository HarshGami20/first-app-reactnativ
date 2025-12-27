import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { IconSymbol } from './ui/icon-symbol';
import { Colors } from '../constants/theme';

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
}) {
  const theme = Colors[colorScheme];

  return (
    <View className="bg-white rounded-[36px] p-4 pt-[50px] rounded-tl-none rounded-tr-none">
      <View className="flex-row justify-between items-center mb-4">
        <Text className="text-2xl font-bold tracking-wide text-black">{title}</Text>
        {showProfile && (
          <TouchableOpacity className="w-10 h-10 rounded-full justify-center items-center">
            <IconSymbol name="profile" size={24} color={theme.text} />
          </TouchableOpacity>
        )}
      </View>

      {showSecondaryTabs && secondaryTabs.length > 0 && (
        <View className="flex-row justify-between items-center">
          <View className="flex-row gap-6">
            {secondaryTabs.map((tab) => (
              <TouchableOpacity
                key={tab.id}
                className={`py-2 px-1 ${activeSecondaryTab === tab.id ? 'border-b-2' : ''}`}
                style={activeSecondaryTab === tab.id ? { borderBottomColor: Colors.dark.orange } : {}}
                onPress={() => onSecondaryTabPress?.(tab.id)}
              >
                <Text
                  className="text-base font-semibold"
                  style={{ color: activeSecondaryTab === tab.id ? theme.orange : theme.text }}
                >
                  {tab.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          {showNewButton && (
            <TouchableOpacity
              className="px-4 py-2 rounded-lg"
              style={{ backgroundColor: theme.orange }}
              onPress={onNewPress}
            >
              <Text className="text-white text-sm font-bold">+ NEW</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
      {showNewButton && !showSecondaryTabs && (
        <View className="mt-3 items-end">
          <TouchableOpacity
            className="px-4 py-2 rounded-lg"
            style={{ backgroundColor: theme.orange }}
            onPress={onNewPress}
          >
            <Text className="text-white text-sm font-bold">+ NEW</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

