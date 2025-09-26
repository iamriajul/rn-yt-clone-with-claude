import React, { useState, useCallback } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Text,
  RefreshControl,
  Platform,
} from 'react-native';
import VideoCard from '../../../src/components/VideoCard';
import { mockVideos, mockCategories } from '../../../src/utils/mockData';
import { useWindowDimensions } from '../../../src/utils/responsive';
import { Category } from '../../../src/types';
import { useColorScheme } from 'react-native';

export default function HomeScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [videos, setVideos] = useState(mockVideos);
  const dimensions = useWindowDimensions();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setVideos([...mockVideos].sort(() => Math.random() - 0.5));
      setRefreshing(false);
    }, 1500);
  }, []);

  const renderCategoryItem = ({ item }: { item: Category }) => (
    <TouchableOpacity
      style={[
        styles.categoryChip,
        {
          backgroundColor:
            item.id === selectedCategory
              ? isDark
                ? '#fff'
                : '#000'
              : isDark
              ? '#3f3f3f'
              : '#f2f2f2',
        },
      ]}
      onPress={() => setSelectedCategory(item.id)}
    >
      <Text
        style={[
          styles.categoryText,
          {
            color:
              item.id === selectedCategory
                ? isDark
                  ? '#000'
                  : '#fff'
                : isDark
                ? '#fff'
                : '#000',
          },
        ]}
      >
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  const renderVideoItem = ({ item, index }: { item: any; index: number }) => {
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
        <VideoCard video={item} width={cardWidth} />
      </View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#0f0f0f' : '#fff' }]}>
      <View style={styles.categoriesContainer}>
        <FlatList
          data={mockCategories}
          renderItem={renderCategoryItem}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesList}
        />
      </View>
      <FlatList
        data={videos}
        renderItem={renderVideoItem}
        keyExtractor={(item) => item.id}
        numColumns={dimensions.columns}
        key={dimensions.columns}
        contentContainerStyle={styles.videoGrid}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={isDark ? '#fff' : '#000'}
          />
        }
        showsVerticalScrollIndicator={Platform.OS === 'web'}
        removeClippedSubviews={Platform.OS !== 'web'}
        maxToRenderPerBatch={10}
        windowSize={21}
        initialNumToRender={10}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  categoriesContainer: {
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#e5e5e5',
  },
  categoriesList: {
    paddingHorizontal: 16,
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginRight: 8,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '500',
  },
  videoGrid: {
    paddingTop: 16,
    paddingBottom: 100,
  },
  videoCardContainer: {
    marginBottom: 16,
  },
});