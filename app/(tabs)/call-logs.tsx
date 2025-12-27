import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, SafeAreaView, Platform, useColorScheme } from 'react-native';
import { ScreenHeader } from '@/components/screen-header';
import { Colors } from '@/constants/theme';

interface CallLog {
  number: string;
  type: string;
  date: string;
  duration: string;
}

export default function CallLogsScreen() {
  const [callLogs] = useState<CallLog[]>([]);
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  // Note: Call log access requires native modules
  // For iOS: Call logs are not accessible due to privacy restrictions
  // For Android: You would need to use a native module like react-native-call-log
  // This is a demonstration screen showing the UI structure

  if (Platform.OS === 'ios') {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
        <ScreenHeader title="Call Logs" colorScheme={colorScheme ?? 'light' as 'light' | 'dark'} />
        <View style={styles.centerContent}>
          <Text style={[styles.text, { color: theme.text }]}>
            Call logs are not accessible on iOS due to privacy restrictions.
          </Text>
          <Text style={[styles.text, { color: theme.text }]}>
            This feature is only available on Android.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScreenHeader title="Call Logs" colorScheme={colorScheme ?? 'light' as 'light' | 'dark'} />
      <View style={styles.headerInfo}>
        <Text style={[styles.subtitle, { color: theme.text }]}>
          {callLogs.length} call{callLogs.length !== 1 ? 's' : ''} found
        </Text>
        <Text style={[styles.note, { color: theme.text }]}>
          Note: This is a demonstration. Full implementation requires native modules.
        </Text>
      </View>

      <ScrollView style={styles.callLogsList}>
        {callLogs.length === 0 ? (
          <Text style={[styles.emptyText, { color: theme.text }]}>No call logs found</Text>
        ) : (
          callLogs.map((log, index) => (
            <View key={index} style={[styles.callLogItem, { backgroundColor: theme.cardBg, borderColor: theme.cardBorder }]}>
              <Text style={[styles.callLogNumber, { color: theme.text }]}>{log.number}</Text>
              <View style={styles.callLogInfo}>
                <Text style={[styles.callLogType, { color: getCallTypeColor(log.type, theme) }]}>
                  {log.type}
                </Text>
                <Text style={[styles.callLogDate, { color: theme.text, opacity: 0.7 }]}>{log.date}</Text>
                <Text style={[styles.callLogDuration, { color: theme.text, opacity: 0.7 }]}>
                  Duration: {log.duration}
                </Text>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function getCallTypeColor(type: string, theme: any): string {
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerInfo: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 10,
    opacity: 0.7,
  },
  note: {
    fontSize: 12,
    marginBottom: 10,
    opacity: 0.6,
    fontStyle: 'italic',
  },
  text: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 10,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  callLogsList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  callLogItem: {
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
  },
  callLogNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  callLogInfo: {
    marginTop: 5,
  },
  callLogType: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 5,
  },
  callLogDate: {
    fontSize: 14,
    marginBottom: 3,
  },
  callLogDuration: {
    fontSize: 14,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    opacity: 0.6,
  },
});
