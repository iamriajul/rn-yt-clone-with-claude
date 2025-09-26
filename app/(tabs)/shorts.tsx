import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  FlatList,
  Platform,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { mockShorts } from '../../src/utils/mockData';
import { Video } from '../../src/types';
import { useColorScheme } from 'react-native';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface ShortItemProps {
  item: Video;
  index: number;
}

function ShortItem({ item }: ShortItemProps) {
  const [liked, setLiked] = useState(false);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <View style={styles.shortContainer}>
      <Image source={{ uri: item.thumbnail }} style={styles.shortImage} />

      <View style={styles.overlay}>
        <View style={styles.shortInfo}>
          <View style={styles.channelInfo}>
            <Image source={{ uri: item.channelAvatar }} style={styles.channelAvatar} />
            <TouchableOpacity>
              <Text style={styles.channelName}>
                {item.channelName}
                {item.verified && ' ✓'}
              </Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.shortTitle} numberOfLines={2}>
            {item.title}
          </Text>
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => setLiked(!liked)}
          >
            <MaterialIcons
              name={liked ? 'thumb-up' : 'thumb-up-off-alt'}
              size={28}
              color="#fff"
            />
            <Text style={styles.actionText}>Like</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <MaterialIcons name="thumb-down-off-alt" size={28} color="#fff" />
            <Text style={styles.actionText}>Dislike</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <MaterialIcons name="comment" size={28} color="#fff" />
            <Text style={styles.actionText}>Comment</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <MaterialIcons name="share" size={28} color="#fff" />
            <Text style={styles.actionText}>Share</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <MaterialIcons name="more-horiz" size={28} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

export default function ShortsScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const renderItem = ({ item, index }: { item: Video; index: number }) => (
    <ShortItem item={item} index={index} />
  );

  return (
    <View style={[styles.container, { backgroundColor: '#000' }]}>
      <FlatList
        data={mockShorts}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={screenHeight}
        snapToAlignment="start"
        decelerationRate="fast"
        removeClippedSubviews={Platform.OS !== 'web'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  shortContainer: {
    width: screenWidth,
    height: screenHeight,
    position: 'relative',
  },
  shortImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    top: 0,
    justifyContent: 'flex-end',
    padding: 16,
    paddingBottom: 100,
  },
  shortInfo: {
    marginBottom: 20,
  },
  channelInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  channelAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#fff',
  },
  channelName: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  shortTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 22,
  },
  actionButtons: {
    position: 'absolute',
    right: 16,
    bottom: 100,
    alignItems: 'center',
    gap: 20,
  },
  actionButton: {
    alignItems: 'center',
  },
  actionText: {
    color: '#fff',
    fontSize: 10,
    marginTop: 4,
  },
});