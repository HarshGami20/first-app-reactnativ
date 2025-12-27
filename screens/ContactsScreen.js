import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert, useColorScheme } from 'react-native';
import * as Contacts from 'expo-contacts';
import { Colors } from '../constants/theme';

export default function ContactsScreen() {
  const [contacts, setContacts] = useState([]);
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
      <View className="flex-1 justify-center items-center p-5">
        <Text className="text-lg text-center mb-5" style={{ color: theme.text }}>Contacts permission is required</Text>
        <TouchableOpacity 
          className="p-4 rounded-lg items-center mt-5"
          style={{ backgroundColor: theme.orange }} 
          onPress={requestPermission}
        >
          <Text className="text-base font-bold text-white">Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View className="flex-1">
      <View className="p-4">
        <Text className="text-base opacity-70" style={{ color: theme.text }}>
          {contacts.length} contact{contacts.length !== 1 ? 's' : ''} found
        </Text>
      </View>

      <ScrollView className="flex-1 px-5">
        {contacts.length === 0 ? (
          <Text className="text-center mt-10 text-base opacity-60" style={{ color: theme.text }}>No contacts found</Text>
        ) : (
          contacts.map((contact, index) => (
            <View key={index} className="p-4 rounded-xl mb-2.5 border" style={{ backgroundColor: theme.cardBg, borderColor: theme.cardBorder }}>
              <Text className="text-lg font-bold mb-2.5" style={{ color: theme.text }}>
                {contact.name || 'Unnamed Contact'}
              </Text>
              {contact.phoneNumbers && contact.phoneNumbers.length > 0 && (
                <View className="mt-1">
                  <Text className="text-sm font-semibold mt-1 opacity-70" style={{ color: theme.text }}>Phone:</Text>
                  {contact.phoneNumbers.map((phone, phoneIndex) => (
                    <Text key={phoneIndex} className="text-sm ml-2.5 mt-0.5 opacity-80" style={{ color: theme.text }}>
                      {phone.number} ({phone.label})
                    </Text>
                  ))}
                </View>
              )}
              {contact.emails && contact.emails.length > 0 && (
                <View className="mt-1">
                  <Text className="text-sm font-semibold mt-1 opacity-70" style={{ color: theme.text }}>Email:</Text>
                  {contact.emails.map((email, emailIndex) => (
                    <Text key={emailIndex} className="text-sm ml-2.5 mt-0.5 opacity-80" style={{ color: theme.text }}>
                      {email.email} ({email.label})
                    </Text>
                  ))}
                </View>
              )}
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

