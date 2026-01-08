import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import LeafletMap from '../../components/LeafletMap';

export default function Discover() {
  const [mapError, setMapError] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState({
    name: 'New Delhi, India',
    lat: 28.6139,
    lng: 77.2090
  });

  const popularDestinations = [
    { name: 'New Delhi', lat: 28.6139, lng: 77.2090, icon: 'business' },
    { name: 'Mumbai', lat: 19.0760, lng: 72.8777, icon: 'boat' },
    { name: 'Goa', lat: 15.2993, lng: 74.1240, icon: 'sunny' },
    { name: 'Jaipur', lat: 26.9124, lng: 75.7873, icon: 'color-palette' },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Discover</Text>
      <Text style={styles.subheader}>Explore amazing destinations</Text>

      {/* Map Section */}
      <View style={styles.mapContainer}>
        {mapError ? (
          <View style={styles.mapErrorContainer}>
            <Ionicons name="map-outline" size={40} color="#ccc" />
            <Text style={styles.mapErrorText}>Map unavailable</Text>
            <TouchableOpacity 
              style={styles.retryButton}
              onPress={() => setMapError(false)}
            >
              <Text style={styles.retryText}>Retry</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <LeafletMap 
            latitude={selectedDestination.lat} 
            longitude={selectedDestination.lng} 
            zoom={12} 
          />
        )}
      </View>

      {/* Popular Destinations */}
      <Text style={styles.sectionTitle}>Popular Destinations</Text>
      <View style={styles.destinationsGrid}>
        {popularDestinations.map((dest, index) => (
          <TouchableOpacity 
            key={index}
            style={[
              styles.destinationCard,
              selectedDestination.name === dest.name && styles.selectedCard
            ]}
            onPress={() => setSelectedDestination({ name: dest.name, lat: dest.lat, lng: dest.lng })}
          >
            <Ionicons 
              name={dest.icon} 
              size={28} 
              color={selectedDestination.name === dest.name ? '#fff' : '#7300e6'} 
            />
            <Text style={[
              styles.destName,
              selectedDestination.name === dest.name && styles.selectedText
            ]}>
              {dest.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Travel Tips */}
      <Text style={styles.sectionTitle}>Travel Tips</Text>
      <View style={styles.tipCard}>
        <Ionicons name="bulb-outline" size={24} color="#7300e6" />
        <View style={styles.tipContent}>
          <Text style={styles.tipTitle}>Plan Ahead</Text>
          <Text style={styles.tipText}>Book accommodations and transport early for better deals</Text>
        </View>
      </View>

      <View style={styles.tipCard}>
        <Ionicons name="wallet-outline" size={24} color="#7300e6" />
        <View style={styles.tipContent}>
          <Text style={styles.tipTitle}>Budget Wisely</Text>
          <Text style={styles.tipText}>Set a daily budget and track your expenses</Text>
        </View>
      </View>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 25,
    paddingTop: 50,
  },
  header: {
    fontFamily: 'outfit-bold',
    fontSize: 30,
    color: '#333',
  },
  subheader: {
    fontFamily: 'outfit',
    fontSize: 16,
    color: '#888',
    marginBottom: 20,
  },
  mapContainer: {
    height: 250,
    borderRadius: 15,
    overflow: 'hidden',
    marginBottom: 25,
    backgroundColor: '#f0f0f0',
  },
  mapErrorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
  },
  mapErrorText: {
    fontFamily: 'outfit',
    fontSize: 14,
    color: '#888',
    marginTop: 10,
  },
  retryButton: {
    marginTop: 15,
    paddingHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: '#7300e6',
    borderRadius: 8,
  },
  retryText: {
    color: '#fff',
    fontFamily: 'outfit-medium',
  },
  sectionTitle: {
    fontFamily: 'outfit-bold',
    fontSize: 20,
    color: '#333',
    marginBottom: 15,
  },
  destinationsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  destinationCard: {
    width: '48%',
    backgroundColor: '#f0e6ff',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  selectedCard: {
    backgroundColor: '#7300e6',
  },
  destName: {
    fontFamily: 'outfit-medium',
    fontSize: 14,
    color: '#333',
    marginTop: 8,
  },
  selectedText: {
    color: '#fff',
  },
  tipCard: {
    flexDirection: 'row',
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    alignItems: 'center',
  },
  tipContent: {
    marginLeft: 15,
    flex: 1,
  },
  tipTitle: {
    fontFamily: 'outfit-bold',
    fontSize: 16,
    color: '#333',
  },
  tipText: {
    fontFamily: 'outfit',
    fontSize: 13,
    color: '#666',
    marginTop: 3,
  },
});
