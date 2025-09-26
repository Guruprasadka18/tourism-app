import React from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

// Reusable Card Component
const Card = ({ image, title, type = 'category' }) => (
  <View style={type === 'category' ? styles.categoryItem : styles.featuredItem}>
    <Image source={image} style={type === 'category' ? styles.categoryBox : styles.featuredImage} />
    <Text style={type === 'category' ? styles.categoryTitle : styles.featuredTitle}>{title}</Text>
  </View>
);

export default function HomeScreen() {
  const categories = [
    { image: require('../../assets/images/adventure.png'), title: 'Adventure' },
    { image: require('../../assets/images/Relaxation.png'), title: 'Relaxation' },
    { image: require('../../assets/images/food.png'), title: 'Food' }
  ];

  const featured = [
    { image: require('../../assets/images/tropicalparadise.png'), title: 'Tropical Paradise' },
    { image: require('../../assets/images/mountain.png'), title: 'Mountain Escape' }
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Virgin Experience Days</Text>
        <Text style={styles.subtitle}>Unforgettable Experiences Awaits</Text>
      </View>

      {/* Hero Section */}
      <View style={styles.heroSection}>
        <Image source={require('../../assets/images/hero.png')} style={styles.heroImage} />
        <View style={styles.heroContent}>
          <Text style={styles.heroTitle}>Explore the World</Text>
          <Text style={styles.heroText}>Discover amazing places and create unforgettable memories</Text>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Explore Now</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Categories */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Popular Categories</Text>
        <View style={styles.row}>
          {categories.map((item, index) => (
            <Card key={index} {...item} type="category" />
          ))}
        </View>
      </View>

      {/* Featured */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Featured Destinations</Text>
        <View style={styles.row}>
          {featured.map((item, index) => (
            <Card key={index} {...item} type="featured" />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { padding: 20, paddingTop: 60, backgroundColor: '#1a365d' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#fff', marginBottom: 5 },
  subtitle: { fontSize: 16, color: '#cbd5e0' },
  heroSection: { position: 'relative', height: 300 },
  heroImage: { width: '100%', height: '100%' },
  heroContent: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, backgroundColor: 'rgba(0,0,0,0.5)' },
  heroTitle: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginBottom: 5 },
  heroText: { fontSize: 16, color: '#e2e8f0', marginBottom: 15 },
  button: { backgroundColor: '#3182ce', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8, alignSelf: 'flex-start' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  section: { padding: 20 },
  sectionTitle: { fontSize: 22, fontWeight: 'bold', color: '#2d3748', marginBottom: 15 },
  row: { flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap' },
  categoryItem: { alignItems: 'center', width: (width - 60) / 3 },
  categoryBox: { width: 80, height: 80, borderRadius: 12, marginBottom: 8 },
  categoryTitle: { fontSize: 14, fontWeight: '500', color: '#4a5568', textAlign: 'center' },
  featuredItem: { width: (width - 50) / 2, marginBottom: 15 },
  featuredImage: { width: '100%', height: 120, borderRadius: 12, marginBottom: 8 },
  featuredTitle: { fontSize: 16, fontWeight: '600', color: '#2d3748' },
});