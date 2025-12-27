import React, { useState } from 'react';
import { View, Text, ScrollView, Platform, useColorScheme } from 'react-native';
import { Colors } from '../constants/theme';

export default function CallLogsScreen() {
  const [callLogs] = useState([]);
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  if (Platform.OS === 'ios') {
    return (
      <View className="flex-1 justify-center items-center p-5">
        <Text className="text-base text-center mb-2.5" style={{ color: theme.text }}>
          Call logs are not accessible on iOS due to privacy restrictions.
        </Text>
        <Text className="text-base text-center mb-2.5" style={{ color: theme.text }}>
          This feature is only available on Android.
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-1">
      <View className="px-5 pt-2.5 pb-2.5">
        <Text className="text-base mb-2.5 opacity-70" style={{ color: theme.text }}>
          {callLogs.length} call{callLogs.length !== 1 ? 's' : ''} found
        </Text>
        <Text className="text-xs mb-2.5 opacity-60 italic" style={{ color: theme.text }}>
          Note: This is a demonstration. Full implementation requires native modules.
        </Text>
      </View>

      <ScrollView className="flex-1 px-5">
        {callLogs.length === 0 ? (
          <Text className="text-center mt-10 text-base opacity-60" style={{ color: theme.text }}>No call logs found</Text>
        ) : (
          callLogs.map((log, index) => (
            <View key={index} className="p-4 rounded-xl mb-2.5 border" style={{ backgroundColor: theme.cardBg, borderColor: theme.cardBorder }}>
              <Text className="text-lg font-bold mb-2.5" style={{ color: theme.text }}>{log.number}</Text>
              <View className="mt-1">
                <Text className="text-sm font-semibold mb-1" style={{ color: getCallTypeColor(log.type, theme) }}>
                  {log.type}
                </Text>
                <Text className="text-sm mb-1 opacity-70" style={{ color: theme.text }}>{log.date}</Text>
                <Text className="text-sm opacity-70" style={{ color: theme.text }}>
                  Duration: {log.duration}
                </Text>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

function getCallTypeColor(type, theme) {
  switch (type) {
    case 'Incoming':
      return '#4CAF50';
    case 'Outgoing':
      return '#2196F3';
    case 'Missed':
      return '#F44336';
    default:
      return theme.text;
  }
}

