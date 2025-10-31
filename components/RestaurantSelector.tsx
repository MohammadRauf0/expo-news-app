import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';

const restaurants = [
  { id: 1, name: 'kopp' },
  { id: 2, name: 'krem' },
  { id: 3, name: 'kamsdnkw' },
];

const RestaurantSelector = () => {
  const [selectedRestaurant, setSelectedRestaurant] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const scaleAnim = new Animated.Value(1);

  const selectRandomRestaurant = () => {
    setIsAnimating(true);

    // Animation sequence
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1.1,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    // Simulate random selection with a slight delay for effect
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * restaurants.length);
      setSelectedRestaurant(restaurants[randomIndex].name);
      setIsAnimating(false);
    }, 300);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Restaurant Selector</Text>
      <Text style={styles.subtitle}>Can't decide where to eat?</Text>

      <View style={styles.restaurantListContainer}>
        <Text style={styles.listTitle}>Available Restaurants:</Text>
        {restaurants.map((restaurant) => (
          <View key={restaurant.id} style={styles.restaurantItem}>
            <Text style={styles.restaurantName}>• {restaurant.name}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={selectRandomRestaurant}
        disabled={isAnimating}
      >
        <Text style={styles.buttonText}>
          {isAnimating ? 'Selecting...' : 'Pick Random Restaurant'}
        </Text>
      </TouchableOpacity>

      {selectedRestaurant && (
        <Animated.View
          style={[
            styles.resultContainer,
            { transform: [{ scale: scaleAnim }] }
          ]}
        >
          <Text style={styles.resultLabel}>You should eat at:</Text>
          <Text style={styles.resultText}>{selectedRestaurant}</Text>
        </Animated.View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
    marginBottom: 40,
    textAlign: 'center',
  },
  restaurantListContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    marginBottom: 30,
    width: '100%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
  },
  restaurantItem: {
    paddingVertical: 8,
  },
  restaurantName: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#FF4C4C',
    paddingVertical: 18,
    paddingHorizontal: 40,
    borderRadius: 30,
    shadowColor: '#FF4C4C',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
    minWidth: 250,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  resultContainer: {
    marginTop: 40,
    padding: 30,
    backgroundColor: '#4CAF50',
    borderRadius: 20,
    alignItems: 'center',
    width: '100%',
    maxWidth: 400,
    shadowColor: '#4CAF50',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  resultLabel: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 10,
    fontWeight: '500',
  },
  resultText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
});

export default RestaurantSelector;
