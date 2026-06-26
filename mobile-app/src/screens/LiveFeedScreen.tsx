import React, { useState, useRef } from 'react';
import {
  View,
  FlatList,
  Dimensions,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { height: screenHeight, width: screenWidth } = Dimensions.get('window');

const FEED_POSTS = [
  {
    id: 1,
    type: 'short',
    platform: 'tiktok',
    creator: '@DanceVibes',
    avatar: '🎵',
    content: '✨ New choreo just dropped!',
    likes: 487200,
    comments: 12540,
    shares: 8920,
    trending: true,
  },
  {
    id: 2,
    type: 'live',
    platform: 'kick',
    creator: '@GamingPro',
    avatar: '⚡',
    content: 'LIVE: Competitive FPS Tournament',
    viewers: 42300,
    trending: true,
  },
  {
    id: 3,
    type: 'short',
    platform: 'tiktok',
    creator: '@ComedyClips',
    avatar: '😂',
    content: 'POV: You forgot to mute during a zoom call',
    likes: 652100,
    comments: 18950,
    shares: 24300,
    trending: true,
  },
  {
    id: 4,
    type: 'reel',
    platform: 'instagram',
    creator: '@FitnessLife',
    avatar: '💪',
    content: 'Morning workout motivation 🔥',
    likes: 234100,
    comments: 5420,
    shares: 3100,
    trending: false,
  },
  {
    id: 5,
    type: 'reel',
    platform: 'instagram',
    creator: '@TravelBug',
    avatar: '✈️',
    content: 'Hidden gem beaches you need to visit 🏝️',
    likes: 342000,
    comments: 7210,
    shares: 5840,
    trending: false,
  },
  {
    id: 6,
    type: 'live',
    platform: 'kick',
    creator: '@MusicProducer',
    avatar: '🎹',
    content: 'LIVE: Beat Making Session & Q&A',
    viewers: 18900,
    trending: true,
  },
];

const PLATFORMS = {
  tiktok: { name: 'TikTok', icon: '🎵', gradients: ['#000000', '#2a2a2a'] },
  instagram: { name: 'Instagram', icon: '📷', gradients: ['#c1272d', '#e95950'] },
  youtube: { name: 'YouTube', icon: '▶️', gradients: ['#ff0000', '#cc0000'] },
  kick: { name: 'Kick', icon: '⚡', gradients: ['#14b8a6', '#0d9488'] },
};

const LiveVideoCard = ({ post }) => {
  const [liked, setLiked] = useState(false);

  return (
    <View style={[styles.container, { height: screenHeight - 100 }]}>
      <LinearGradient
        colors={PLATFORMS[post.platform].gradients}
        style={styles.videoContainer}
      >
        <View style={styles.videoPlaceholder}>
          <Text style={styles.avatarText}>{post.avatar}</Text>
        </View>

        {/* Live Badge */}
        {post.type === 'live' && (
          <View style={styles.liveBadge}>
            <View style={styles.liveIndicator} />
            <Text style={styles.liveText}>LIVE</Text>
          </View>
        )}

        {/* Trending Badge */}
        {post.trending && (
          <View style={styles.trendingBadge}>
            <Text style={styles.trendingText}>🔥 Trending</Text>
          </View>
        )}

        {/* Creator Info - Top Left */}
        <View style={styles.creatorInfoTop}>
          <View style={styles.creatorRow}>
            <View style={styles.creatorAvatar}>
              <Text style={styles.creatorAvatarText}>{post.avatar}</Text>
            </View>
            <View style={styles.creatorText}>
              <Text style={styles.creatorName}>{post.creator}</Text>
              <Text style={styles.platformName}>{PLATFORMS[post.platform].name}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.followButton}>
            <Text style={styles.followButtonText}>Follow</Text>
          </TouchableOpacity>
        </View>

        {/* Content & Actions - Bottom */}
        <View style={styles.contentContainer}>
          <View style={styles.contentText}>
            <Text style={styles.contentDescription}>{post.content}</Text>
          </View>

          {/* Right Side Actions */}
          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => setLiked(!liked)}
            >
              <Text style={styles.actionIcon}>{liked ? '❤️' : '🤍'}</Text>
              <Text style={styles.actionLabel}>
                {liked ? ((post.likes + 1) / 1000).toFixed(0) : (post.likes / 1000).toFixed(0)}K
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>💬</Text>
              <Text style={styles.actionLabel}>{(post.comments / 1000).toFixed(0)}K</Text>
            </TouchableOpacity>

            {post.shares && (
              <TouchableOpacity style={styles.actionButton}>
                <Text style={styles.actionIcon}>🔗</Text>
                <Text style={styles.actionLabel}>{(post.shares / 1000).toFixed(0)}K</Text>
              </TouchableOpacity>
            )}

            {post.viewers && (
              <TouchableOpacity style={styles.actionButton}>
                <Text style={styles.actionIcon}>👁️</Text>
                <Text style={styles.actionLabel}>{(post.viewers / 1000).toFixed(0)}K</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>⋮</Text>
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
};

const LiveFeedScreen = () => {
  const [filter, setFilter] = useState('all');
  const scrollRef = useRef<FlatList>(null);

  const filteredPosts =
    filter === 'all'
      ? FEED_POSTS
      : FEED_POSTS.filter((post) => post.platform === filter);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerLabel}>LIVE CONTENT</Text>
          <Text style={styles.headerTitle}>Unified Creator Feed</Text>
        </View>
      </View>

      {/* Filter Buttons */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
        contentContainerStyle={styles.filterContent}
      >
        {['all', 'tiktok', 'instagram', 'kick'].map((platform) => (
          <TouchableOpacity
            key={platform}
            onPress={() => setFilter(platform)}
            style={[
              styles.filterButton,
              filter === platform && styles.filterButtonActive,
            ]}
          >
            <Text
              style={[
                styles.filterButtonText,
                filter === platform && styles.filterButtonTextActive,
              ]}
            >
              {platform === 'all'
                ? '🌐 All'
                : `${PLATFORMS[platform].icon} ${PLATFORMS[platform].name}`}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Feed */}
      <FlatList
        ref={scrollRef}
        data={filteredPosts}
        renderItem={({ item }) => <LiveVideoCard post={item} />}
        keyExtractor={(item) => item.id.toString()}
        pagingEnabled
        snapToInterval={screenHeight - 100}
        decelerationRate="fast"
        scrollEventThrottle={16}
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
  filterContainer: {
    borderBottomWidth: 1,
    borderBottomColor: '#27272a',
  },
  filterContent: {
    paddingHorizontal: 8,
    paddingVertical: 12,
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ffffff1a',
  },
  filterButtonActive: {
    backgroundColor: '#c41e3a',
    borderColor: '#c41e3a',
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#a1a1aa',
  },
  filterButtonTextActive: {
    color: '#ffffff',
  },
  container: {
    width: screenWidth,
  },
  videoContainer: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 12,
  },
  videoPlaceholder: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 80,
  },
  liveBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#dc2626',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  liveIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ffffff',
  },
  liveText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  trendingBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#c41e3a',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  trendingText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
  },
  creatorInfoTop: {
    zIndex: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  creatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  creatorAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(196, 30, 58, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#c41e3a',
  },
  creatorAvatarText: {
    fontSize: 20,
  },
  creatorText: {
    gap: 2,
  },
  creatorName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#ffffff',
  },
  platformName: {
    fontSize: 11,
    color: '#a1a1aa',
  },
  followButton: {
    backgroundColor: '#c41e3a',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
  },
  followButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
  },
  contentContainer: {
    flexDirection: 'row',
    gap: 12,
    paddingBottom: 20,
  },
  contentText: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
  },
  contentDescription: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    lineHeight: 20,
  },
  actionButtons: {
    gap: 12,
    justifyContent: 'flex-end',
  },
  actionButton: {
    alignItems: 'center',
    gap: 4,
  },
  actionIcon: {
    fontSize: 28,
  },
  actionLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#ffffff',
  },
});

export default LiveFeedScreen;
