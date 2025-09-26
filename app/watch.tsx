import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  Platform,
} from 'react-native';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useColorScheme } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { mockVideos } from '../src/utils/mockData';
import VideoCard from '../src/components/VideoCard';
import { useWindowDimensions } from '../src/utils/responsive';

const { width: screenWidth } = Dimensions.get('window');

export default function WatchScreen() {
  const { v } = useLocalSearchParams();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const dimensions = useWindowDimensions();
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const video = mockVideos.find((vid) => vid.id === v) || mockVideos[0];
  const relatedVideos = mockVideos.filter((vid) => vid.id !== v);

  const videoHeight = dimensions.isDesktop
    ? (screenWidth * 0.7 * 9) / 16
    : (screenWidth * 9) / 16;

  const ActionButton = ({
    icon,
    label,
    active,
    onPress,
  }: {
    icon: string;
    label: string;
    active?: boolean;
    onPress?: () => void;
  }) => (
    <TouchableOpacity style={styles.actionButton} onPress={onPress}>
      <MaterialIcons
        name={icon as any}
        size={20}
        color={active ? (isDark ? '#fff' : '#000') : isDark ? '#aaa' : '#606060'}
      />
      <Text
        style={[
          styles.actionLabel,
          {
            color: active ? (isDark ? '#fff' : '#000') : isDark ? '#aaa' : '#606060',
          },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  const VideoPlayer = () => (
    <View style={[styles.videoPlayer, { height: videoHeight }]}>
      <Image
        source={{ uri: video.thumbnail }}
        style={styles.videoThumbnail}
        resizeMode="cover"
      />
      <View style={styles.playButtonOverlay}>
        <MaterialIcons name="play-circle-filled" size={64} color="#fff" />
      </View>
    </View>
  );

  const VideoInfo = () => (
    <View style={styles.videoInfo}>
      <Text style={[styles.videoTitle, { color: isDark ? '#fff' : '#000' }]}>
        {video.title}
      </Text>
      <Text style={[styles.videoMeta, { color: isDark ? '#aaa' : '#606060' }]}>
        {video.views} • {video.timestamp}
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.actionsContainer}
      >
        <ActionButton
          icon={liked ? 'thumb-up' : 'thumb-up-off-alt'}
          label="Like"
          active={liked}
          onPress={() => {
            setLiked(!liked);
            setDisliked(false);
          }}
        />
        <ActionButton
          icon={disliked ? 'thumb-down' : 'thumb-down-off-alt'}
          label="Dislike"
          active={disliked}
          onPress={() => {
            setDisliked(!disliked);
            setLiked(false);
          }}
        />
        <ActionButton icon="share" label="Share" />
        <ActionButton icon="download" label="Download" />
        <ActionButton icon="content-cut" label="Clip" />
        <ActionButton icon="library-add" label="Save" />
        <ActionButton icon="flag" label="Report" />
      </ScrollView>

      <View style={styles.channelSection}>
        <TouchableOpacity
          style={styles.channelInfo}
          onPress={() => router.push(`/channel/${video.channelId}`)}
        >
          <Image source={{ uri: video.channelAvatar }} style={styles.channelAvatar} />
          <View style={styles.channelTextInfo}>
            <View style={styles.channelNameRow}>
              <Text style={[styles.channelName, { color: isDark ? '#fff' : '#000' }]}>
                {video.channelName}
              </Text>
              {video.verified && (
                <MaterialIcons
                  name="check-circle"
                  size={14}
                  color={isDark ? '#aaa' : '#606060'}
                />
              )}
            </View>
            <Text style={[styles.subscriberCount, { color: isDark ? '#aaa' : '#606060' }]}>
              1.2M subscribers
            </Text>
          </View>
        </TouchableOpacity>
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
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.descriptionContainer}>
        <Text
          style={[styles.description, { color: isDark ? '#fff' : '#000' }]}
          numberOfLines={2}
        >
          {video.description ||
            'This is a sample video description. Tap to see more details about this video...'}
        </Text>
      </TouchableOpacity>

      <View style={styles.commentsSection}>
        <Text style={[styles.commentsTitle, { color: isDark ? '#fff' : '#000' }]}>
          Comments
        </Text>
        <Text style={[styles.commentCount, { color: isDark ? '#aaa' : '#606060' }]}>
          1,234
        </Text>
      </View>
    </View>
  );

  const content = (
    <>
      <VideoPlayer />
      <VideoInfo />
      <View style={styles.relatedSection}>
        <Text style={[styles.relatedTitle, { color: isDark ? '#fff' : '#000' }]}>
          Related videos
        </Text>
        {relatedVideos.map((relatedVideo) => (
          <VideoCard
            key={relatedVideo.id}
            video={relatedVideo}
            layout="horizontal"
            showChannelAvatar={false}
          />
        ))}
      </View>
    </>
  );

  if (dimensions.isDesktop) {
    return (
      <View style={[styles.desktopContainer, { backgroundColor: isDark ? '#0f0f0f' : '#fff' }]}>
        <ScrollView style={styles.desktopMainContent} showsVerticalScrollIndicator={false}>
          <VideoPlayer />
          <VideoInfo />
        </ScrollView>
        <ScrollView style={styles.desktopSidebar} showsVerticalScrollIndicator={false}>
          <Text style={[styles.relatedTitle, { color: isDark ? '#fff' : '#000' }]}>
            Related videos
          </Text>
          {relatedVideos.map((relatedVideo) => (
            <VideoCard
              key={relatedVideo.id}
              video={relatedVideo}
              layout="horizontal"
              showChannelAvatar={false}
            />
          ))}
        </ScrollView>
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: isDark ? '#0f0f0f' : '#fff' }]}
      showsVerticalScrollIndicator={false}
    >
      {content}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  desktopContainer: {
    flex: 1,
    flexDirection: 'row',
  },
  desktopMainContent: {
    flex: 1,
    padding: 24,
    paddingRight: 12,
  },
  desktopSidebar: {
    width: 400,
    padding: 24,
    paddingLeft: 12,
  },
  videoPlayer: {
    width: '100%',
    backgroundColor: '#000',
    position: 'relative',
  },
  videoThumbnail: {
    width: '100%',
    height: '100%',
  },
  playButtonOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  videoInfo: {
    padding: 16,
  },
  videoTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  videoMeta: {
    fontSize: 14,
    marginBottom: 12,
  },
  actionsContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginRight: 8,
    borderRadius: 20,
    backgroundColor: 'transparent',
  },
  actionLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 6,
  },
  channelSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#e5e5e5',
  },
  channelInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  channelAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  channelTextInfo: {
    flex: 1,
  },
  channelNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  channelName: {
    fontSize: 16,
    fontWeight: '600',
    marginRight: 4,
  },
  subscriberCount: {
    fontSize: 12,
    marginTop: 2,
  },
  subscribeButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  subscribeButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  descriptionContainer: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: '#e5e5e5',
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
  commentsSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderColor: '#e5e5e5',
  },
  commentsTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  },
  commentCount: {
    fontSize: 14,
  },
  relatedSection: {
    padding: 16,
  },
  relatedTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 16,
  },
});