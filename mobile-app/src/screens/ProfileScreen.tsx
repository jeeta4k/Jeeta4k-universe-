import React from 'react';
import { View, Text, SafeAreaView, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const ProfileScreen = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarLarge}>
            <Text style={styles.avatarText}>👤</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.username}>@CreatorName</Text>
            <Text style={styles.bio}>Content Creator | Music Lover | Jeeta4K Creator</Text>
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>12.5K</Text>
                <Text style={styles.statLabel}>Followers</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>2.3M</Text>
                <Text style={styles.statLabel}>Views</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>$1.2K</Text>
                <Text style={styles.statLabel}>Earnings</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.buttonPrimary}>
            <Text style={styles.buttonPrimaryText}>Edit Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.buttonSecondary}>
            <Text style={styles.buttonSecondaryText}>Share Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Menu Items */}
        <View style={styles.menuSection}>
          <MenuItem icon="📝" label="My Videos" value="12 videos" />
          <MenuItem icon="❤️" label="Liked Videos" value="234 videos" />
          <MenuItem icon="💾" label="Saved Items" value="45 items" />
          <MenuItem icon="💰" label="Earnings" value="$1,234.50" />
          <MenuItem icon="⚙️" label="Settings" value="" />
          <MenuItem icon="🔐" label="Privacy & Security" value="" />
          <MenuItem icon="📧" label="Help & Support" value="" />
        </View>

        <TouchableOpacity style={styles.logoutButton}>
          <Text style={styles.logoutText}>Sign Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const MenuItem = ({ icon, label, value }) => (
  <TouchableOpacity style={styles.menuItem}>
    <View style={styles.menuLeft}>
      <Text style={styles.menuIcon}>{icon}</Text>
      <Text style={styles.menuLabel}>{label}</Text>
    </View>
    {value ? <Text style={styles.menuValue}>{value}</Text> : <Text style={styles.menuArrow}>›</Text>}
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#050712',
  },
  container: {
    padding: 16,
    gap: 16,
  },
  profileHeader: {
    flexDirection: 'row',
    gap: 16,
    alignItems: 'flex-start',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#27272a',
  },
  avatarLarge: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#c41e3a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 50,
  },
  profileInfo: {
    flex: 1,
    gap: 8,
  },
  username: {
    fontSize: 18,
    fontWeight: '900',
    color: '#ffffff',
  },
  bio: {
    fontSize: 13,
    color: '#a1a1aa',
    lineHeight: 18,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#ffffff0a',
    borderWidth: 1,
    borderColor: '#27272a',
    borderRadius: 8,
    paddingVertical: 8,
  },
  statNumber: {
    fontSize: 14,
    fontWeight: '900',
    color: '#c41e3a',
  },
  statLabel: {
    fontSize: 11,
    color: '#71717a',
    marginTop: 2,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  buttonPrimary: {
    flex: 1,
    backgroundColor: '#c41e3a',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonPrimaryText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 14,
  },
  buttonSecondary: {
    flex: 1,
    backgroundColor: '#ffffff0a',
    borderWidth: 1,
    borderColor: '#27272a',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonSecondaryText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 14,
  },
  menuSection: {
    backgroundColor: '#ffffff0a',
    borderWidth: 1,
    borderColor: '#27272a',
    borderRadius: 12,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#27272a',
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuIcon: {
    fontSize: 20,
  },
  menuLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  menuValue: {
    fontSize: 13,
    color: '#71717a',
  },
  menuArrow: {
    fontSize: 18,
    color: '#71717a',
  },
  logoutButton: {
    backgroundColor: '#dc262633',
    borderWidth: 1,
    borderColor: '#dc2626',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  logoutText: {
    color: '#dc2626',
    fontWeight: '700',
    fontSize: 14,
  },
});

export default ProfileScreen;
