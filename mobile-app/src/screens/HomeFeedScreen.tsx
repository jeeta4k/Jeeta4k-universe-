import React from 'react';
import { View, Text, SafeAreaView, StyleSheet, FlatList } from 'react-native';

const HOME_FEED_POSTS = [
  {
    id: 1,
    creator: '@DanceVibes',
    avatar: '🎵',
    content: 'New choreo just dropped!',
    likes: 487200,
  },
  {
    id: 2,
    creator: '@FitnessLife',
    avatar: '💪',
    content: 'Morning workout motivation 🔥',
    likes: 234100,
  },
  {
    id: 3,
    creator: '@ComedyClips',
    avatar: '😂',
    content: 'POV: You forgot to mute during zoom call',
    likes: 652100,
  },
];

const FeedCard = ({ post }) => (
  <View style={styles.card}>
    <View style={styles.cardHeader}>
      <View style={styles.creatorInfo}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>{post.avatar}</Text>
        </View>
        <Text style={styles.creatorName}>{post.creator}</Text>
      </View>
      <Text style={styles.moreButton}>⋮</Text>
    </View>
    <Text style={styles.cardContent}>{post.content}</Text>
    <View style={styles.cardFooter}>
      <Text style={styles.likes}>❤️ {(post.likes / 1000).toFixed(0)}K</Text>
      <Text style={styles.likes}>💬 Comments</Text>
      <Text style={styles.likes}>🔗 Share</Text>
    </View>
  </View>
);

const HomeFeedScreen = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View style={styles.logoBox}>
          <Text style={styles.logo}>J4</Text>
        </View>
        <View>
          <Text style={styles.headerLabel}>JEETA4K</Text>
          <Text style={styles.headerTitle}>Home Feed</Text>
        </View>
      </View>

      <FlatList
        data={HOME_FEED_POSTS}
        renderItem={({ item }) => <FeedCard post={item} />}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.feedContainer}
        scrollEnabled={true}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#050712',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#27272a',
  },
  logoBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#c41e3a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    fontSize: 20,
    fontWeight: '900',
    color: '#ffffff',
  },
  headerLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
    color: '#71717a',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#ffffff',
  },
  feedContainer: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 12,
  },
  card: {
    backgroundColor: '#ffffff0a',
    borderWidth: 1,
    borderColor: '#27272a',
    borderRadius: 12,
    padding: 12,
    gap: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  creatorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  avatarCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#c41e3a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 20,
  },
  creatorName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  moreButton: {
    fontSize: 18,
  },
  cardContent: {
    fontSize: 14,
    color: '#ffffff',
    lineHeight: 20,
  },
  cardFooter: {
    flexDirection: 'row',
    gap: 16,
  },
  likes: {
    fontSize: 12,
    color: '#a1a1aa',
  },
});

export default HomeFeedScreen;
