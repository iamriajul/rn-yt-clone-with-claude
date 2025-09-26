import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ScrollView,
  RefreshControl,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { mockVideos, mockChannels } from '../../src/utils/mockData';
import VideoCard from '../../src/components/VideoCard';
import { useColorScheme } from 'react-native';
import { useWindowDimensions } from '../../src/utils/responsive';
import { Channel } from '../../src/types';

export default function SubscriptionsScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const dimensions = useWindowDimensions();

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1500);
  };

  const renderChannelItem = ({ item }: { item: Channel }) => (
    <TouchableOpacity style={styles.channelItem}>
      <Image source={{ uri: item.avatar }} style={styles.channelAvatar} />
      <View
        style={[
          styles.liveIndicator,
          { backgroundColor: Math.random() > 0.7 ? '#ff0000' : 'transparent' },
        ]}
      />
      <Text
        style={[styles.channelName, { color: isDark ? '#fff' : '#000' }]}
        numberOfLines={1}
      >
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  const renderVideoItem = ({ item }: { item: any }) => {
    if (dimensions.isMobile) {
      return <VideoCard video={item} layout="vertical" />;
    }
    return <VideoCard video={item} layout="horizontal" />;
  };

  const ListHeader = () => (
    <>
      <View style={styles.channelsSection}>
        <FlatList
          data={mockChannels}
          renderItem={renderChannelItem}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.channelsList}
        />
      </View>

      <View style={styles.manageSection}>
        <TouchableOpacity style={styles.manageButton}>
          <Text style={[styles.manageText, { color: isDark ? '#3ea6ff' : '#065fd4' }]}>
            All
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.manageButton}>
          <Text style={[styles.manageText, { color: isDark ? '#3ea6ff' : '#065fd4' }]}>
            Today
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.manageButton}>
          <Text style={[styles.manageText, { color: isDark ? '#3ea6ff' : '#065fd4' }]}>
            Continue watching
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.manageButton}>
          <Text style={[styles.manageText, { color: isDark ? '#3ea6ff' : '#065fd4' }]}>
            Unwatched
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.manageButton}>
          <Text style={[styles.manageText, { color: isDark ? '#3ea6ff' : '#065fd4' }]}>
            Live
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.manageButton}>
          <Text style={[styles.manageText, { color: isDark ? '#3ea6ff' : '#065fd4' }]}>
            Posts
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: isDark ? '#fff' : '#000' }]}>
          Latest
        </Text>
        <TouchableOpacity style={styles.manageButton}>
          <MaterialIcons name="tune" size={20} color={isDark ? '#fff' : '#000'} />
          <Text style={[styles.manageText, { color: isDark ? '#fff' : '#000' }]}>
            Manage
          </Text>
        </TouchableOpacity>
      </View>
    </>
  );

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#0f0f0f' : '#fff' }]}>
      <FlatList
        data={mockVideos}
        renderItem={renderVideoItem}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={ListHeader}
        contentContainerStyle={styles.videoList}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={isDark ? '#fff' : '#000'}
          />
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  channelsSection: {
    paddingVertical: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: '#e5e5e5',
  },
  channelsList: {
    paddingHorizontal: 16,
  },
  channelItem: {
    alignItems: 'center',
    marginRight: 24,
    width: 72,
  },
  channelAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginBottom: 8,
  },
  liveIndicator: {
    position: 'absolute',
    top: 48,
    right: 4,
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#fff',
  },
  channelName: {
    fontSize: 12,
    textAlign: 'center',
  },
  manageSection: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: '#e5e5e5',
  },
  manageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  manageText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#e5e5e5',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  videoList: {
    paddingBottom: 100,
  },
});