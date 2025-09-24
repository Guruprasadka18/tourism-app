import React from 'react';
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

const { width } = Dimensions.get('window');

// Category Item Component
const CategoryItem = ({ image, title }: { image: any; title: string }) => (
  <View style={styles.categoryItem}>
    <Image 
      source={image} 
      style={styles.categoryBox}
      resizeMode="cover"
    />
    <Text style={styles.categoryTitle}>{title}</Text>
  </View>
);

// Featured Destination Item Component
const FeaturedItem = ({ image, title }: { image: any; title: string }) => (
  <View style={styles.featuredItem}>
    <Image 
      source={image} 
      style={styles.featuredImage}
      resizeMode="cover"
    />
    <Text style={styles.featuredTitle}>{title}</Text>
  </View>
);

// Main Component
export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.title}>Virgin Experience Days</Text>
        <Text style={styles.subtitle}>Unforgettable Experiences Awaits</Text>
      </View>

      {/* Hero Section */}
      <View style={styles.heroSection}>
        <Image 
          source={require('../../assets/images/hero.png')} 
          style={styles.heroImage}
        />
        <View style={styles.heroContent}>
          <Text style={styles.heroTitle}>Explore the World</Text>
          <Text style={styles.heroText}>
            Discover amazing places and create unforgettable memories
          </Text>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Explore Now</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Categories Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Popular Categories</Text>
        <View style={styles.categoriesContainer}>
          <CategoryItem  
            image={require('../../assets/images/adventure.png')}
            title="Adventure" 
          />
          <CategoryItem  
            image={require('../../assets/images/Relaxation.png')}
            title="Relaxation" 
          />
          <CategoryItem  
            image={require('../../assets/images/food.png')}
            title="Food" 
          />
        </View>
      </View>

      {/* Featured Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Featured Destinations</Text>
        <View style={styles.featuredContainer}>
          <FeaturedItem
            image={require('../../assets/images/tropicalparadise.png')}
            title="Tropical Paradise"
          />
          <FeaturedItem
            image={require('../../assets/images/mountain.png')}
            title="Mountain Escape"
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#1a365d',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#cbd5e0',
  },
  heroSection: {
    position: 'relative',
    height: 300,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  heroText: {
    fontSize: 16,
    color: '#e2e8f0',
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#3182ce',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2d3748',
    marginBottom: 15,
  },
  categoriesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  categoryItem: {
    alignItems: 'center',
    width: (width - 60) / 3,
  },
  categoryBox: {
    width: 80,
    height: 80,
    borderRadius: 12,
    marginBottom: 8,
  },
  categoryTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#4a5568',
    textAlign: 'center',
  },
  featuredContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  featuredItem: {
    width: (width - 50) / 2,
    marginBottom: 15,
  },
  featuredImage: {
    width: '100%',
    height: 120,
    borderRadius: 12,
    marginBottom: 8,
  },
  featuredTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2d3748',
  },
});