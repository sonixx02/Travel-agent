import { View, Text, StyleSheet, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import React, { useState, useEffect } from 'react';
import { auth } from '../configs/FirebaseConfig';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function Index() {
  const [authLoading, setAuthLoading] = useState(true);
  const [error, setError] = useState(null);
  const user = auth.currentUser;
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        setAuthLoading(true);
        const unsubscribe = auth.onAuthStateChanged((authUser) => {
          if (authUser) {
            // User is signed in
            setAuthLoading(false);
          } else {
            // No user signed in, redirect to sign-in
            router.replace('/auth/sign-in');
          }
        });
        return () => unsubscribe();
      } catch (err) {
        setError('Authentication error. Please try again.');
        setAuthLoading(false);
      }
    };

    checkAuth();
  }, []);

  const handleStartPlanning = () => {
    try {
      router.push('/create-trip/searchPlace');
    } catch (err) {
      setError('Navigation error. Please restart the app.');
    }
  };

  const handleViewTrips = () => {
    try {
      router.push('/(tabs)/mytrip');
    } catch (err) {
      setError('Navigation error. Please restart the app.');
    }
  };

  if (authLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#7300e6" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Ionicons name="alert-circle-outline" size={60} color="#FF4D4D" />
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity 
          style={styles.retryButton}
          onPress={() => {
            setError(null);
            setAuthLoading(true);
          }}
        >
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.welcomeText}>Welcome Back!</Text>
        <Text style={styles.nameText}>{user?.email?.split('@')[0] || 'Traveler'}</Text>
      </View>

      {/* Hero Section */}
      <View style={styles.heroSection}>
        <Ionicons name="airplane" size={80} color="#7300e6" />
        <Text style={styles.heroTitle}>AI Travel Planner</Text>
        <Text style={styles.heroSubtitle}>Plan your perfect getaway</Text>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity 
          style={styles.primaryButton}
          onPress={handleStartPlanning}
        >
          <Ionicons name="add-circle-outline" size={24} color="#fff" />
          <Text style={styles.primaryButtonText}>Start Planning</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.secondaryButton}
          onPress={handleViewTrips}
        >
          <Ionicons name="list-outline" size={24} color="#7300e6" />
          <Text style={styles.secondaryButtonText}>My Trips</Text>
        </TouchableOpacity>
      </View>

      {/* Features */}
      <View style={styles.featuresContainer}>
        <View style={styles.featureCard}>
          <Ionicons name="location-outline" size={32} color="#7300e6" />
          <Text style={styles.featureTitle}>Explore</Text>
          <Text style={styles.featureText}>Discover amazing destinations</Text>
        </View>

        <View style={styles.featureCard}>
          <Ionicons name="calendar-outline" size={32} color="#7300e6" />
          <Text style={styles.featureTitle}>Plan</Text>
          <Text style={styles.featureText}>Organize your travel dates</Text>
        </View>

        <View style={styles.featureCard}>
          <Ionicons name="wallet-outline" size={32} color="#7300e6" />
          <Text style={styles.featureTitle}>Budget</Text>
          <Text style={styles.featureText}>Set your travel budget</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 25,
    paddingTop: 60,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
    fontFamily: 'outfit',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#FF4D4D',
    textAlign: 'center',
    marginTop: 15,
    marginBottom: 20,
    fontFamily: 'outfit',
  },
  retryButton: {
    backgroundColor: '#7300e6',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 10,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'outfit-medium',
  },
  header: {
    marginBottom: 30,
  },
  welcomeText: {
    fontSize: 18,
    color: '#666',
    fontFamily: 'outfit',
  },
  nameText: {
    fontSize: 32,
    fontFamily: 'outfit-bold',
    color: '#333',
    textTransform: 'capitalize',
  },
  heroSection: {
    alignItems: 'center',
    marginBottom: 40,
    paddingVertical: 30,
  },
  heroTitle: {
    fontSize: 28,
    fontFamily: 'outfit-bold',
    color: '#333',
    marginTop: 15,
  },
  heroSubtitle: {
    fontSize: 16,
    fontFamily: 'outfit',
    color: '#666',
    marginTop: 5,
  },
  actionsContainer: {
    marginBottom: 40,
  },
  primaryButton: {
    backgroundColor: '#7300e6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: '#7300e6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'outfit-medium',
    marginLeft: 10,
  },
  secondaryButton: {
    backgroundColor: '#f0e6ff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#7300e6',
  },
  secondaryButtonText: {
    color: '#7300e6',
    fontSize: 18,
    fontFamily: 'outfit-medium',
    marginLeft: 10,
  },
  featuresContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  featureCard: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  featureTitle: {
    fontSize: 14,
    fontFamily: 'outfit-bold',
    color: '#333',
    marginTop: 8,
  },
  featureText: {
    fontSize: 11,
    fontFamily: 'outfit',
    color: '#666',
    textAlign: 'center',
    marginTop: 4,
  },
});
