import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useColorScheme } from 'react-native';
import { useRouter } from 'expo-router';

export default function ProfileScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const router = useRouter();

  const profileOptions = [
    { id: 'channel', title: 'Your channel', icon: 'account-circle' },
    { id: 'studio', title: 'YouTube Studio', icon: 'bar-chart' },
    { id: 'switch', title: 'Switch account', icon: 'switch-account' },
    { id: 'incognito', title: 'Turn on Incognito', icon: 'visibility-off' },
  ];

  const menuSections = [
    {
      title: '',
      items: [
        { id: 'history', title: 'History', icon: 'history' },
        { id: 'playlists', title: 'Playlists', icon: 'playlist-play' },
        { id: 'videos', title: 'Your videos', icon: 'video-library' },
        { id: 'movies', title: 'Your movies & TV', icon: 'movie' },
        { id: 'downloads', title: 'Downloads', icon: 'download' },
        { id: 'clips', title: 'Your clips', icon: 'content-cut' },
      ],
    },
    {
      title: '',
      items: [
        { id: 'premium', title: 'YouTube Premium', icon: 'play-circle-filled' },
        { id: 'purchases', title: 'Purchases and memberships', icon: 'card-membership' },
        { id: 'data', title: 'Time watched', icon: 'access-time' },
      ],
    },
    {
      title: '',
      items: [
        { id: 'help', title: 'Help & feedback', icon: 'help-outline' },
      ],
    },
  ];

  const renderMenuItem = (item: any) => (
    <TouchableOpacity
      key={item.id}
      style={styles.menuItem}
      activeOpacity={0.7}
    >
      <MaterialIcons
        name={item.icon}
        size={24}
        color={isDark ? '#fff' : '#000'}
      />
      <Text style={[styles.menuItemText, { color: isDark ? '#fff' : '#000' }]}>
        {item.title}
      </Text>
      <MaterialIcons
        name="chevron-right"
        size={24}
        color={isDark ? '#aaa' : '#606060'}
      />
    </TouchableOpacity>
  );

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: isDark ? '#0f0f0f' : '#fff' }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.profileSection}>
        <View style={styles.profileHeader}>
          <Image
            source={{ uri: 'https://picsum.photos/200/200?random=999' }}
            style={styles.profileAvatar}
          />
          <View style={styles.profileInfo}>
            <Text style={[styles.profileName, { color: isDark ? '#fff' : '#000' }]}>
              John Doe
            </Text>
            <Text style={[styles.profileHandle, { color: isDark ? '#aaa' : '#606060' }]}>
              @johndoe • View channel
            </Text>
          </View>
        </View>

        <View style={styles.profileOptions}>
          {profileOptions.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={styles.profileOption}
              activeOpacity={0.7}
            >
              <MaterialIcons
                name={option.icon as any}
                size={24}
                color={isDark ? '#fff' : '#000'}
              />
              <Text
                style={[styles.profileOptionText, { color: isDark ? '#fff' : '#000' }]}
              >
                {option.title}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {menuSections.map((section, index) => (
        <View key={index} style={styles.menuSection}>
          {section.title && (
            <Text style={[styles.sectionTitle, { color: isDark ? '#aaa' : '#606060' }]}>
              {section.title}
            </Text>
          )}
          {section.items.map(renderMenuItem)}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  profileSection: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  profileAvatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    marginRight: 16,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 4,
  },
  profileHandle: {
    fontSize: 14,
  },
  profileOptions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  profileOption: {
    alignItems: 'center',
    padding: 8,
  },
  profileOptionText: {
    fontSize: 11,
    marginTop: 4,
  },
  menuSection: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  menuItemText: {
    flex: 1,
    fontSize: 16,
    marginLeft: 24,
  },
});