import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  Platform,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useColorScheme } from 'react-native';
import { useRouter } from 'expo-router';
import VideoCard from '../src/components/VideoCard';
import { mockVideos } from '../src/utils/mockData';
import { useWindowDimensions } from '../src/utils/responsive';

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState(mockVideos);
  const [recentSearches, setRecentSearches] = useState([
    'React Native tutorial',
    'TypeScript best practices',
    'Expo SDK 54',
    'Mobile app development',
    'JavaScript tips',
  ]);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const router = useRouter();
  const dimensions = useWindowDimensions();

  useEffect(() => {
    if (searchQuery) {
      const filtered = mockVideos.filter(
        (video) =>
          video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          video.channelName.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(filtered);
    } else {
      setSearchResults(mockVideos);
    }
  }, [searchQuery]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query && !recentSearches.includes(query)) {
      setRecentSearches([query, ...recentSearches.slice(0, 4)]);
    }
  };

  const SearchHeader = () => (
    <View style={[styles.searchHeader, { backgroundColor: isDark ? '#212121' : '#fff' }]}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
        <MaterialIcons name="arrow-back" size={24} color={isDark ? '#fff' : '#000'} />
      </TouchableOpacity>
      <View style={[styles.searchInputContainer, { backgroundColor: isDark ? '#3f3f3f' : '#f2f2f2' }]}>
        <MaterialIcons name="search" size={20} color={isDark ? '#aaa' : '#606060'} />
        <TextInput
          style={[styles.searchInput, { color: isDark ? '#fff' : '#000' }]}
          placeholder="Search YouTube"
          placeholderTextColor={isDark ? '#aaa' : '#606060'}
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSubmitEditing={() => handleSearch(searchQuery)}
          autoFocus
          returnKeyType="search"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <MaterialIcons name="clear" size={20} color={isDark ? '#aaa' : '#606060'} />
          </TouchableOpacity>
        )}
      </View>
      <TouchableOpacity style={styles.voiceButton}>
        <MaterialIcons name="mic" size={24} color={isDark ? '#fff' : '#000'} />
      </TouchableOpacity>
    </View>
  );

  const RecentSearchItem = ({ item }: { item: string }) => (
    <TouchableOpacity
      style={styles.recentSearchItem}
      onPress={() => handleSearch(item)}
    >
      <MaterialIcons name="history" size={20} color={isDark ? '#aaa' : '#606060'} />
      <Text style={[styles.recentSearchText, { color: isDark ? '#fff' : '#000' }]}>
        {item}
      </Text>
      <TouchableOpacity>
        <MaterialIcons name="close" size={18} color={isDark ? '#aaa' : '#606060'} />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const renderSearchResult = ({ item }: { item: any }) => {
    const layout = dimensions.isMobile ? 'horizontal' : 'horizontal';
    return <VideoCard video={item} layout={layout} />;
  };

  const ListEmptyComponent = () => (
    <View style={styles.emptyContainer}>
      {searchQuery ? (
        <>
          <MaterialIcons name="search-off" size={64} color={isDark ? '#aaa' : '#606060'} />
          <Text style={[styles.emptyText, { color: isDark ? '#aaa' : '#606060' }]}>
            No results found for "{searchQuery}"
          </Text>
          <Text style={[styles.emptySubtext, { color: isDark ? '#999' : '#999' }]}>
            Try different keywords or remove search filters
          </Text>
        </>
      ) : (
        <View style={styles.recentSearchesContainer}>
          <Text style={[styles.recentSearchesTitle, { color: isDark ? '#fff' : '#000' }]}>
            Recent searches
          </Text>
          {recentSearches.map((search, index) => (
            <RecentSearchItem key={index} item={search} />
          ))}
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDark ? '#0f0f0f' : '#fff' }]}>
      <SearchHeader />
      <FlatList
        data={searchQuery ? searchResults : []}
        renderItem={renderSearchResult}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.searchResults}
        ListEmptyComponent={ListEmptyComponent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: '#e5e5e5',
  },
  backButton: {
    padding: 8,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    marginHorizontal: 8,
    borderRadius: 8,
    height: 40,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    marginLeft: 8,
    paddingVertical: 8,
  },
  voiceButton: {
    padding: 8,
  },
  searchResults: {
    paddingTop: 8,
    paddingHorizontal: Platform.OS === 'web' ? 16 : 0,
    paddingBottom: 100,
  },
  emptyContainer: {
    flex: 1,
    padding: 32,
  },
  emptyText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
  },
  recentSearchesContainer: {
    paddingTop: 8,
  },
  recentSearchesTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  recentSearchItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  recentSearchText: {
    flex: 1,
    fontSize: 15,
    marginLeft: 24,
  },
});