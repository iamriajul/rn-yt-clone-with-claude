import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useColorScheme } from 'react-native';
import { useRouter } from 'expo-router';

export default function CreateScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const router = useRouter();

  const createOptions = [
    {
      id: 'upload',
      title: 'Upload video',
      icon: 'upload',
      description: 'Share your videos with the world',
    },
    {
      id: 'short',
      title: 'Create a Short',
      icon: 'play-box-outline',
      description: 'Record a short vertical video',
    },
    {
      id: 'live',
      title: 'Go live',
      icon: 'broadcast-on-home',
      description: 'Connect with your audience in real time',
    },
    {
      id: 'post',
      title: 'Create post',
      icon: 'text-box-outline',
      description: 'Share updates with your community',
    },
  ];

  const handleOptionPress = (option: string) => {
    router.back();
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: isDark ? '#212121' : '#fff' }]}
    >
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: isDark ? '#fff' : '#000' }]}>
          Create
        </Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.closeButton}>
          <MaterialIcons name="close" size={24} color={isDark ? '#fff' : '#000'} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {createOptions.map((option) => (
          <TouchableOpacity
            key={option.id}
            style={[
              styles.optionCard,
              { backgroundColor: isDark ? '#3f3f3f' : '#f9f9f9' },
            ]}
            onPress={() => handleOptionPress(option.id)}
            activeOpacity={0.7}
          >
            <View
              style={[
                styles.iconContainer,
                { backgroundColor: isDark ? '#606060' : '#e0e0e0' },
              ]}
            >
              {option.icon === 'upload' ? (
                <MaterialIcons name="upload" size={28} color={isDark ? '#fff' : '#000'} />
              ) : option.icon === 'broadcast-on-home' ? (
                <MaterialIcons
                  name="podcasts"
                  size={28}
                  color={isDark ? '#fff' : '#000'}
                />
              ) : (
                <MaterialCommunityIcons
                  name={option.icon as any}
                  size={28}
                  color={isDark ? '#fff' : '#000'}
                />
              )}
            </View>
            <View style={styles.optionContent}>
              <Text
                style={[styles.optionTitle, { color: isDark ? '#fff' : '#000' }]}
              >
                {option.title}
              </Text>
              <Text
                style={[
                  styles.optionDescription,
                  { color: isDark ? '#aaa' : '#606060' },
                ]}
              >
                {option.description}
              </Text>
            </View>
            <MaterialIcons
              name="chevron-right"
              size={24}
              color={isDark ? '#aaa' : '#606060'}
            />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#e5e5e5',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
  },
  closeButton: {
    position: 'absolute',
    right: 16,
    padding: 4,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  optionContent: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  optionDescription: {
    fontSize: 13,
  },
});