import React, { useState } from 'react';
import { View, Text, SafeAreaView, StyleSheet, TextInput, TouchableOpacity, FlatList } from 'react-native';

const SEARCH_RESULTS = [
  { id: 1, title: 'Best Trending Videos', creator: '@TrendingHub', views: '2.3M', emoji: '🔥' },
  { id: 2, title: 'Music Production Tutorial', creator: '@MusicPro', views: '1.2M', emoji: '🎵' },
  { id: 3, title: 'Fitness Challenges', creator: '@FitnessPro', views: '890K', emoji: '💪' },
  { id: 4, title: 'Comedy Sketches', creator: '@ComedyClub', views: '1.5M', emoji: '😂' },
];

const ResultCard = ({ result }) => (
  <View style={styles.resultCard}>
    <View style={styles.resultEmoji}>
      <Text style={styles.emojiText}>{result.emoji}</Text>
    </View>
    <View style={styles.resultInfo}>
      <Text style={styles.resultTitle}>{result.title}</Text>
      <Text style={styles.resultCreator}>{result.creator}</Text>
      <Text style={styles.resultViews}>{result.views} views</Text>
    </View>
    <TouchableOpacity style={styles.resultPlay}>
      <Text style={styles.playIcon}>▶️</Text>
    </TouchableOpacity>
  </View>
);

const SearchScreen = () => {
  const [query, setQuery] = useState('');
  const [showResults, setShowResults] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerLabel}>ENCRYPTED SEARCH</Text>
        <Text style={styles.headerTitle}>Forbidden Engine</Text>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search creators, videos, topics..."
          placeholderTextColor="#71717a"
          value={query}
          onChangeText={(text) => {
            setQuery(text);
            setShowResults(text.length > 0);
          }}
        />
        <TouchableOpacity style={styles.searchButton}>
          <Text style={styles.searchButtonIcon}>🔍</Text>
        </TouchableOpacity>
      </View>

      {!showResults && (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>🔐</Text>
          <Text style={styles.emptyText}>End-to-end encrypted search</Text>
          <Text style={styles.emptySubtext}>Your searches are private and secure</Text>
        </View>
      )}

      {showResults && (
        <FlatList
          data={SEARCH_RESULTS}
          renderItem={({ item }) => <ResultCard result={item} />}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.resultsList}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#050712',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#27272a',
  },
  headerLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
    color: '#71717a',
    marginBottom: 4,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: '#ffffff',
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#ffffff0a',
    borderWidth: 1,
    borderColor: '#27272a',
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    color: '#ffffff',
  },
  searchButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#c41e3a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchButtonIcon: {
    fontSize: 20,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  emptyIcon: {
    fontSize: 60,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
  },
  emptySubtext: {
    fontSize: 13,
    color: '#71717a',
  },
  resultsList: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 8,
  },
  resultCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff0a',
    borderWidth: 1,
    borderColor: '#27272a',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    gap: 12,
  },
  resultEmoji: {
    width: 50,
    height: 50,
    backgroundColor: '#ffffff05',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emojiText: {
    fontSize: 28,
  },
  resultInfo: {
    flex: 1,
    gap: 4,
  },
  resultTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  resultCreator: {
    fontSize: 12,
    color: '#71717a',
  },
  resultViews: {
    fontSize: 11,
    color: '#a1a1aa',
  },
  resultPlay: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#c41e3a20',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playIcon: {
    fontSize: 20,
  },
});

export default SearchScreen;
