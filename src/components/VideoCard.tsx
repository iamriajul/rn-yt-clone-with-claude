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
import { useTheme } from '../hooks/useTheme';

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
  const { colors, isDark } = useTheme();

  const cardWidth = width || Dimensions.get('window').width;
  const thumbnailHeight = layout === 'vertical' ? (cardWidth * 9) / 16 : 90;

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
            style={[styles.horizontalTitle, { color: colors.text }]}
            numberOfLines={2}
          >
            {video.title}
          </Text>
          <View style={styles.horizontalMeta}>
            <Text style={[styles.metaText, { color: colors.textSecondary }]}>
              {video.channelName}
              {video.verified && ' ✓'}
            </Text>
            <Text style={[styles.metaText, { color: colors.textSecondary }]}>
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
            style={[styles.title, { color: colors.text }]}
            numberOfLines={2}
          >
            {video.title}
          </Text>
          <TouchableOpacity onPress={handleChannelPress}>
            <View style={styles.channelRow}>
              <Text style={[styles.channelName, { color: colors.textSecondary }]}>
                {video.channelName}
              </Text>
              {video.verified && (
                <MaterialIcons name="check-circle" size={12} color={colors.textSecondary} />
              )}
            </View>
          </TouchableOpacity>
          <Text style={[styles.meta, { color: colors.textSecondary }]}>
            {video.views} • {video.timestamp}
          </Text>
        </View>
        <TouchableOpacity style={styles.moreButton}>
          <MaterialIcons
            name="more-vert"
            size={20}
            color={colors.icon}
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
    backgroundColor: '#202020',
    borderRadius: Platform.OS === 'web' ? 12 : 0,
  },
  durationBadge: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    backgroundColor: 'rgba(0,0,0,0.8)',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 2,
  },
  durationText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
  liveBadge: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    backgroundColor: '#cc0000',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 2,
  },
  liveText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  content: {
    flexDirection: 'row',
    paddingTop: 12,
    paddingHorizontal: Platform.OS === 'web' ? 0 : 4,
  },
  channelAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 12,
    backgroundColor: '#202020',
  },
  textContent: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: Platform.OS === 'web' ? '500' : '600',
    lineHeight: 20,
    marginBottom: 6,
  },
  channelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  channelName: {
    fontSize: 13,
    marginBottom: 2,
  },
  meta: {
    fontSize: 13,
  },
  metaText: {
    fontSize: 13,
    lineHeight: 18,
  },
  moreButton: {
    padding: 2,
    marginLeft: 'auto',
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
    backgroundColor: '#202020',
    borderRadius: Platform.OS === 'web' ? 8 : 0,
  },
  horizontalContent: {
    flex: 1,
    paddingRight: 12,
  },
  horizontalTitle: {
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 20,
    marginBottom: 4,
  },
  horizontalMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
});