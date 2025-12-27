import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Colors } from '@/constants/theme';

interface ContentCardProps {
  title: string;
  subtitle?: string;
  description: string;
  categories?: string[];
  date?: string;
  goal?: string;
  imageUrl?: string;
  profileImage?: string;
  profileName?: string;
  profileRole?: string;
  colorScheme?: 'light' | 'dark';
  onPress?: () => void;
}

export function ContentCard({
  title,
  subtitle,
  description,
  categories = [],
  date,
  goal,
  imageUrl,
  profileImage,
  profileName,
  profileRole,
  colorScheme = 'dark',
  onPress,
}: ContentCardProps) {
  const theme = Colors[colorScheme];

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: theme.cardBg, borderColor: theme.cardBorder }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {profileImage && (
        <View style={styles.profileSection}>
          <View style={styles.profileInfo}>
            <View style={[styles.profileImage, { backgroundColor: theme.cardBorder }]}>
              {profileImage ? (
                <Image source={{ uri: profileImage }} style={styles.profileImg} />
              ) : (
                <Text style={[styles.profileInitial, { color: theme.text }]}>
                  {profileName?.[0]?.toUpperCase() || '?'}
                </Text>
              )}
            </View>
            <View style={styles.profileDetails}>
              {profileName && (
                <Text style={[styles.profileName, { color: theme.text }]}>{profileName}</Text>
              )}
              {profileRole && (
                <Text style={[styles.profileRole, { color: theme.text, opacity: 0.7 }]}>
                  {profileRole}
                </Text>
              )}
            </View>
          </View>
        </View>
      )}

      {imageUrl && (
        <View style={[styles.imageContainer, { backgroundColor: theme.cardBorder }]}>
          <Image 
            source={{ uri: imageUrl }} 
            style={styles.cardImage} 
            resizeMode="cover"
          />
        </View>
      )}

      <View style={styles.content}>
        <Text style={[styles.cardTitle, { color: theme.text }]}>{title}</Text>
        {subtitle && (
          <Text style={[styles.cardSubtitle, { color: theme.text, opacity: 0.8 }]}>
            {subtitle}
          </Text>
        )}
        <Text style={[styles.cardDescription, { color: theme.text, opacity: 0.7 }]} numberOfLines={2}>
          {description}
        </Text>

        <View style={styles.metaInfo}>
          {categories.length > 0 && (
            <View style={styles.categoryContainer}>
              {categories.map((cat, index) => (
                <View
                  key={index}
                  style={[styles.categoryTag, { backgroundColor: theme.cardBorder }]}
                >
                  <Text style={[styles.categoryText, { color: theme.text }]}>{cat}</Text>
                </View>
              ))}
            </View>
          )}

          {date && (
            <Text style={[styles.metaText, { color: theme.text, opacity: 0.6 }]}>Start: {date}</Text>
          )}

          {goal && (
            <View style={[styles.goalBadge, { backgroundColor: theme.orange }]}>
              <Text style={styles.goalText}>{goal}</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    marginBottom: 16,
    marginHorizontal: 20,
    borderWidth: 1,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  profileSection: {
    padding: 16,
    paddingBottom: 12,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileImage: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    overflow: 'hidden',
  },
  profileImg: {
    width: '100%',
    height: '100%',
  },
  profileInitial: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  profileDetails: {
    flex: 1,
  },
  profileName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  profileRole: {
    fontSize: 14,
  },
  imageContainer: {
    width: '100%',
    height: 200,
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  content: {
    padding: 16,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 16,
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  metaInfo: {
    gap: 8,
  },
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryTag: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
  },
  metaText: {
    fontSize: 12,
  },
  goalBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginTop: 4,
  },
  goalText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});

