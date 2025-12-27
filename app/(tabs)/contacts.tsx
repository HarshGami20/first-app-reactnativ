import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, SafeAreaView, Alert, useColorScheme } from 'react-native';
import * as Contacts from 'expo-contacts';
import { ScreenHeader } from '@/components/screen-header';
import { Colors } from '@/constants/theme';

export default function ContactsScreen() {
  const [contacts, setContacts] = useState<Contacts.Contact[]>([]);
  const [permissionGranted, setPermissionGranted] = useState(false);
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  useEffect(() => {
    requestPermission();
  }, []);

  async function requestPermission() {
    const { status } = await Contacts.requestPermissionsAsync();
    if (status === 'granted') {
      setPermissionGranted(true);
      loadContacts();
    } else {
      Alert.alert('Permission needed', 'Contacts permission is required to view contacts');
    }
  }

  async function loadContacts() {
    try {
      const { data } = await Contacts.getContactsAsync({
        fields: [
          Contacts.Fields.Name,
          Contacts.Fields.PhoneNumbers,
          Contacts.Fields.Emails,
        ],
      });

      if (data.length > 0) {
        setContacts(data);
      } else {
        Alert.alert('No contacts', 'No contacts found on this device');
      }
    } catch (err) {
      console.error('Error loading contacts', err);
      Alert.alert('Error', 'Failed to load contacts');
    }
  }

  if (!permissionGranted) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
        <ScreenHeader title="Contacts" colorScheme={colorScheme ?? 'light' as 'light' | 'dark'} />
        <View style={styles.centerContent}>
          <Text style={[styles.text, { color: theme.text }]}>Contacts permission is required</Text>
          <TouchableOpacity 
            style={[styles.button, { backgroundColor: theme.orange }]} 
            onPress={requestPermission}
          >
            <Text style={styles.buttonText}>Grant Permission</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScreenHeader title="Contacts" colorScheme={colorScheme ?? 'light' as 'light' | 'dark'} />
      <View className='p-4'>
        <Text style={[styles.subtitle, { color: theme.text }]}>
          {contacts.length} contact{contacts.length !== 1 ? 's' : ''} found
        </Text>
      </View>

      <ScrollView style={styles.contactsList}>
        {contacts.length === 0 ? (
          <Text style={[styles.emptyText, { color: theme.text }]}>No contacts found</Text>
        ) : (
          contacts.map((contact, index) => (
            <View key={index} style={[styles.contactItem, { backgroundColor: theme.cardBg, borderColor: theme.cardBorder }]}>
              <Text style={[styles.contactName, { color: theme.text }]}>
                {contact.name || 'Unnamed Contact'}
              </Text>
              {contact.phoneNumbers && contact.phoneNumbers.length > 0 && (
                <View style={styles.contactInfo}>
                  <Text style={[styles.contactLabel, { color: theme.text, opacity: 0.7 }]}>Phone:</Text>
                  {contact.phoneNumbers.map((phone, phoneIndex) => (
                    <Text key={phoneIndex} style={[styles.contactValue, { color: theme.text, opacity: 0.8 }]}>
                      {phone.number} ({phone.label})
                    </Text>
                  ))}
                </View>
              )}
              {contact.emails && contact.emails.length > 0 && (
                <View style={styles.contactInfo}>
                  <Text style={[styles.contactLabel, { color: theme.text, opacity: 0.7 }]}>Email:</Text>
                  {contact.emails.map((email, emailIndex) => (
                    <Text key={emailIndex} style={[styles.contactValue, { color: theme.text, opacity: 0.8 }]}>
                      {email.email} ({email.label})
                    </Text>
                  ))}
                </View>
              )}
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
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
    opacity: 0.7,
  },
  button: {
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  text: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  contactsList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  contactItem: {
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
  },
  contactName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  contactInfo: {
    marginTop: 5,
  },
  contactLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 5,
  },
  contactValue: {
    fontSize: 14,
    marginLeft: 10,
    marginTop: 2,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    opacity: 0.6,
  },
});
