import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from 'react-native';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useColorScheme } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { mockChannels, mockVideos } from '../../src/utils/mockData';
import VideoCard from '../../src/components/VideoCard';
import { useWindowDimensions } from '../../src/utils/responsive';

const { width: screenWidth } = Dimensions.get('window');

export default function ChannelScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const dimensions = useWindowDimensions();
  const [activeTab, setActiveTab] = useState('home');
  const [subscribed, setSubscribed] = useState(false);

  const channel = mockChannels.find((ch) => ch.id === id) || mockChannels[0];
  const channelVideos = mockVideos.filter((video) => video.channelId === id);

  const tabs = [
    { id: 'home', label: 'Home' },
    { id: 'videos', label: 'Videos' },
    { id: 'shorts', label: 'Shorts' },
    { id: 'live', label: 'Live' },
    { id: 'playlists', label: 'Playlists' },
    { id: 'community', label: 'Community' },
    { id: 'about', label: 'About' },
  ];

  const ChannelHeader = () => (
    <View>
      {channel.banner && (
        <Image source={{ uri: channel.banner }} style={styles.banner} />
      )}
      <View style={[styles.channelInfo, { backgroundColor: isDark ? '#212121' : '#fff' }]}>
        <View style={styles.channelHeader}>
          <Image source={{ uri: channel.avatar }} style={styles.channelAvatar} />
          <View style={styles.channelDetails}>
            <View style={styles.channelNameRow}>
              <Text style={[styles.channelName, { color: isDark ? '#fff' : '#000' }]}>
                {channel.name}
              </Text>
              {channel.verified && (
                <MaterialIcons name="check-circle" size={20} color="#606060" />
              )}
            </View>
            <Text style={[styles.channelHandle, { color: isDark ? '#aaa' : '#606060' }]}>
              {channel.handle}
            </Text>
            <Text style={[styles.subscriberCount, { color: isDark ? '#aaa' : '#606060' }]}>
              {channel.subscriberCount}
            </Text>
          </View>
        </View>

        <View style={styles.channelActions}>
          <TouchableOpacity
            style={[
              styles.subscribeButton,
              {
                backgroundColor: subscribed
                  ? isDark
                    ? '#3f3f3f'
                    : '#f2f2f2'
                  : isDark
                  ? '#fff'
                  : '#000',
              },
            ]}
            onPress={() => setSubscribed(!subscribed)}
          >
            {subscribed && (
              <MaterialIcons
                name="notifications"
                size={16}
                color={isDark ? '#fff' : '#000'}
              />
            )}
            <Text
              style={[
                styles.subscribeButtonText,
                {
                  color: subscribed
                    ? isDark
                      ? '#fff'
                      : '#000'
                    : isDark
                    ? '#000'
                    : '#fff',
                },
              ]}
            >
              {subscribed ? 'Subscribed' : 'Subscribe'}
            </Text>
            {subscribed && (
              <MaterialIcons
                name="arrow-drop-down"
                size={20}
                color={isDark ? '#fff' : '#000'}
              />
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.iconButton, { backgroundColor: isDark ? '#3f3f3f' : '#f2f2f2' }]}
          >
            <MaterialCommunityIcons name="share-variant" size={20} color={isDark ? '#fff' : '#000'} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.iconButton, { backgroundColor: isDark ? '#3f3f3f' : '#f2f2f2' }]}
          >
            <MaterialIcons name="more-horiz" size={20} color={isDark ? '#fff' : '#000'} />
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.tabContainer}
        >
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab.id}
              style={[
                styles.tab,
                activeTab === tab.id && styles.activeTab,
                activeTab === tab.id && {
                  borderBottomColor: isDark ? '#fff' : '#000',
                },
              ]}
              onPress={() => setActiveTab(tab.id)}
            >
              <Text
                style={[
                  styles.tabText,
                  {
                    color:
                      activeTab === tab.id
                        ? isDark
                          ? '#fff'
                          : '#000'
                        : isDark
                        ? '#aaa'
                        : '#606060',
                  },
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </View>
  );

  const AboutContent = () => (
    <View style={styles.aboutContainer}>
      <Text style={[styles.sectionTitle, { color: isDark ? '#fff' : '#000' }]}>
        Description
      </Text>
      <Text style={[styles.description, { color: isDark ? '#fff' : '#000' }]}>
        {channel.description}
      </Text>

      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: isDark ? '#fff' : '#000' }]}>
            {channel.videoCount}
          </Text>
          <Text style={[styles.statLabel, { color: isDark ? '#aaa' : '#606060' }]}>
            videos
          </Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: isDark ? '#fff' : '#000' }]}>
            {channel.subscriberCount}
          </Text>
          <Text style={[styles.statLabel, { color: isDark ? '#aaa' : '#606060' }]}>
            subscribers
          </Text>
        </View>
      </View>

      <Text style={[styles.joinDate, { color: isDark ? '#aaa' : '#606060' }]}>
        {channel.joinDate}
      </Text>
    </View>
  );

  const renderVideo = ({ item }: { item: any }) => {
    const padding = dimensions.isWeb ? 8 : 12;
    const totalPadding = padding * 2;
    const cardWidth = dimensions.width / dimensions.columns - totalPadding;

    return (
      <View
        style={[
          styles.videoCardContainer,
          {
            width: `${100 / dimensions.columns}%`,
            paddingHorizontal: padding,
          },
        ]}
      >
        <VideoCard video={item} width={cardWidth} showChannelAvatar={false} />
      </View>
    );
  };

  const TabContent = () => {
    switch (activeTab) {
      case 'about':
        return <AboutContent />;
      case 'videos':
      case 'home':
        return (
          <FlatList
            data={channelVideos}
            renderItem={renderVideo}
            keyExtractor={(item) => item.id}
            numColumns={dimensions.columns}
            key={dimensions.columns}
            contentContainerStyle={styles.videoGrid}
            scrollEnabled={false}
          />
        );
      default:
        return (
          <View style={styles.emptyState}>
            <Text style={[styles.emptyText, { color: isDark ? '#aaa' : '#606060' }]}>
              No content available
            </Text>
          </View>
        );
    }
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: isDark ? '#0f0f0f' : '#fff' }]}
      showsVerticalScrollIndicator={false}
    >
      <ChannelHeader />
      <View style={styles.content}>
        <TabContent />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  banner: {
    width: '100%',
    height: screenWidth * 0.25,
    maxHeight: 200,
  },
  channelInfo: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  channelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
  },
  channelAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 16,
  },
  channelDetails: {
    flex: 1,
  },
  channelNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  channelName: {
    fontSize: 20,
    fontWeight: '600',
    marginRight: 6,
  },
  channelHandle: {
    fontSize: 14,
    marginTop: 2,
  },
  subscriberCount: {
    fontSize: 12,
    marginTop: 2,
  },
  channelActions: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  subscribeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    gap: 6,
  },
  subscribeButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabContainer: {
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomWidth: 2,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
  },
  content: {
    minHeight: 400,
  },
  videoGrid: {
    paddingTop: 16,
    paddingBottom: 100,
  },
  videoCardContainer: {
    marginBottom: 16,
  },
  aboutContainer: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 24,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 32,
    marginBottom: 16,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '600',
  },
  statLabel: {
    fontSize: 12,
    marginTop: 4,
  },
  joinDate: {
    fontSize: 12,
  },
  emptyState: {
    padding: 48,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
  },
});