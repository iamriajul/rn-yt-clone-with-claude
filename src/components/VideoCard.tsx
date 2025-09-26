import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Video } from '../types';
import { MaterialIcons } from '@expo/vector-icons';
import { useColorScheme } from 'react-native';

interface VideoCardProps {
  video: Video;
  width?: number;
  showChannelAvatar?: boolean;
  layout?: 'vertical' | 'horizontal';
}

export default function VideoCard({
  video,
  width,
  showChannelAvatar = true,
  layout = 'vertical',
}: VideoCardProps) {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const cardWidth = width || Dimensions.get('window').width;
  const thumbnailHeight = layout === 'vertical' ? (cardWidth * 9) / 16 : 94;

  const handlePress = () => {
    router.push({
      pathname: '/watch',
      params: { v: video.id },
    });
  };

  const handleChannelPress = () => {
    router.push({
      pathname: '/channel/[id]',
      params: { id: video.channelId },
    });
  };

  if (layout === 'horizontal') {
    return (
      <TouchableOpacity
        style={[styles.horizontalContainer, { width: cardWidth }]}
        onPress={handlePress}
        activeOpacity={0.8}
      >
        <View style={styles.horizontalThumbnailContainer}>
          <Image
            source={{ uri: video.thumbnail }}
            style={[styles.horizontalThumbnail, { height: thumbnailHeight }]}
          />
          <View style={styles.durationBadge}>
            <Text style={styles.durationText}>{video.duration}</Text>
          </View>
        </View>
        <View style={styles.horizontalContent}>
          <Text
            style={[styles.horizontalTitle, { color: isDark ? '#fff' : '#000' }]}
            numberOfLines={2}
          >
            {video.title}
          </Text>
          <View style={styles.horizontalMeta}>
            <Text style={[styles.metaText, { color: isDark ? '#aaa' : '#606060' }]}>
              {video.channelName}
              {video.verified && ' ✓'}
            </Text>
            <Text style={[styles.metaText, { color: isDark ? '#aaa' : '#606060' }]}>
              {video.views} • {video.timestamp}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={[styles.container, { width: cardWidth }]}
      onPress={handlePress}
      activeOpacity={0.8}
    >
      <View style={styles.thumbnailContainer}>
        <Image
          source={{ uri: video.thumbnail }}
          style={[styles.thumbnail, { height: thumbnailHeight }]}
        />
        {video.isLive ? (
          <View style={[styles.liveBadge]}>
            <Text style={styles.liveText}>LIVE</Text>
          </View>
        ) : (
          <View style={styles.durationBadge}>
            <Text style={styles.durationText}>{video.duration}</Text>
          </View>
        )}
      </View>
      <View style={styles.content}>
        {showChannelAvatar && (
          <TouchableOpacity onPress={handleChannelPress}>
            <Image source={{ uri: video.channelAvatar }} style={styles.channelAvatar} />
          </TouchableOpacity>
        )}
        <View style={styles.textContent}>
          <Text
            style={[styles.title, { color: isDark ? '#fff' : '#000' }]}
            numberOfLines={2}
          >
            {video.title}
          </Text>
          <TouchableOpacity onPress={handleChannelPress}>
            <Text style={[styles.channelName, { color: isDark ? '#aaa' : '#606060' }]}>
              {video.channelName}
              {video.verified && (
                <MaterialIcons name="check-circle" size={12} color="#606060" />
              )}
            </Text>
          </TouchableOpacity>
          <Text style={[styles.meta, { color: isDark ? '#aaa' : '#606060' }]}>
            {video.views} • {video.timestamp}
          </Text>
        </View>
        <TouchableOpacity style={styles.moreButton}>
          <MaterialIcons
            name="more-vert"
            size={20}
            color={isDark ? '#fff' : '#606060'}
          />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  thumbnailContainer: {
    position: 'relative',
    width: '100%',
  },
  thumbnail: {
    width: '100%',
    backgroundColor: '#e0e0e0',
    borderRadius: Platform.OS === 'web' ? 12 : 8,
  },
  durationBadge: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.8)',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
  },
  durationText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  liveBadge: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: '#ff0000',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  liveText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  content: {
    flexDirection: 'row',
    paddingTop: 12,
    paddingHorizontal: Platform.OS === 'web' ? 0 : 12,
  },
  channelAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 12,
  },
  textContent: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: Platform.OS === 'web' ? '500' : '600',
    lineHeight: 20,
    marginBottom: 4,
  },
  channelName: {
    fontSize: 12,
    marginBottom: 2,
  },
  meta: {
    fontSize: 12,
  },
  metaText: {
    fontSize: 12,
    lineHeight: 18,
  },
  moreButton: {
    padding: 4,
  },
  horizontalContainer: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  horizontalThumbnailContainer: {
    position: 'relative',
    width: 168,
    marginRight: 12,
  },
  horizontalThumbnail: {
    width: 168,
    backgroundColor: '#e0e0e0',
    borderRadius: Platform.OS === 'web' ? 8 : 6,
  },
  horizontalContent: {
    flex: 1,
    paddingRight: 12,
  },
  horizontalTitle: {
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20,
    marginBottom: 4,
  },
  horizontalMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
});