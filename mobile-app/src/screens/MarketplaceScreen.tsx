import React from 'react';
import { View, Text, SafeAreaView, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const PRODUCTS = [
  { id: 1, name: 'Camera Lens', price: '$245', emoji: '📷', rating: '4.8' },
  { id: 2, name: 'Microphone', price: '$120', emoji: '🎤', rating: '4.9' },
  { id: 3, name: 'LED Lights', price: '$89', emoji: '💡', rating: '4.7' },
  { id: 4, name: 'Tripod Stand', price: '$45', emoji: '📺', rating: '4.6' },
];

const ProductCard = ({ product }) => (
  <View style={styles.productCard}>
    <View style={styles.productImage}>
      <Text style={styles.productEmoji}>{product.emoji}</Text>
    </View>
    <Text style={styles.productName}>{product.name}</Text>
    <Text style={styles.productPrice}>{product.price}</Text>
    <Text style={styles.productRating}>⭐ {product.rating}</Text>
    <TouchableOpacity style={styles.buyButton}>
      <Text style={styles.buyButtonText}>Buy Now</Text>
    </TouchableOpacity>
  </View>
);

const MarketplaceScreen = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerLabel}>MARKETPLACE</Text>
        <Text style={styles.headerTitle}>Creator Shop</Text>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>500K+</Text>
            <Text style={styles.statLabel}>Sellers</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>2M+</Text>
            <Text style={styles.statLabel}>Buyers</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>5.2M</Text>
            <Text style={styles.statLabel}>Products</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Featured Products</Text>
        <View style={styles.productsGrid}>
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </View>

        <TouchableOpacity style={styles.exploreButton}>
          <Text style={styles.exploreButtonText}>Explore All Products</Text>
        </TouchableOpacity>
      </ScrollView>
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
  container: {
    padding: 12,
    gap: 16,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#ffffff0a',
    borderWidth: 1,
    borderColor: '#27272a',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '900',
    color: '#c41e3a',
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#71717a',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#ffffff',
    marginTop: 12,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  productCard: {
    width: '48%',
    backgroundColor: '#ffffff0a',
    borderWidth: 1,
    borderColor: '#27272a',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    gap: 8,
  },
  productImage: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: '#ffffff05',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  productEmoji: {
    fontSize: 40,
  },
  productName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#ffffff',
  },
  productPrice: {
    fontSize: 14,
    fontWeight: '900',
    color: '#c41e3a',
  },
  productRating: {
    fontSize: 11,
    color: '#a1a1aa',
  },
  buyButton: {
    width: '100%',
    backgroundColor: '#c41e3a',
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  buyButtonText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 12,
  },
  exploreButton: {
    backgroundColor: 'rgba(196, 30, 58, 0.2)',
    borderWidth: 1,
    borderColor: '#c41e3a',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  exploreButtonText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 14,
  },
});

export default MarketplaceScreen;
