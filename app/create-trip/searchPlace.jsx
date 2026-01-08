import React, { useState,useEffect } from 'react';
import { View, TextInput, Button, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import axios from 'axios';
import { useRouter } from "expo-router";
import { useCreateTrip } from '../../context/CreateTripContext';

export default function SearchPlace() {

  const router = useRouter();
  const { tripData, setTripData } = useCreateTrip();

  // Add console.log to see tripData
  useEffect(() => {
    console.log('Current tripData:', tripData);
  }, [tripData]);

  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (query.trim() === '') {
      setError('Please enter a valid search query.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const places = await searchPlaces(query);
      setResults(places);
    } catch (err) {
      setError('Failed to search places. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectPlace = (place) => {
    setTripData((prevData) => {
      const newData = {
        ...prevData,
        selectedPlace: place,
      };
      console.log('Updated tripData:', newData);
      return newData;
    });
    router.push('/create-trip/selectTraveler');
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Search for a place"
        placeholderTextColor="#888"
        value={query}
        onChangeText={setQuery}
      />
      <Button title="Search" onPress={handleSearch} color="#007BFF" />
      {loading && <ActivityIndicator size="large" color="#007BFF" style={styles.loading} />}
      {error ? (
        <Text style={styles.error}>{error}</Text>
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item) => item.place_id.toString()}
          renderItem={({ item }) => (
            <View style={styles.result}>
              <Text style={styles.resultTitle}>{item.display_name}</Text>
              <Text style={styles.resultDetails}>Lat: {item.lat}</Text>
              <Text style={styles.resultDetails}>Lon: {item.lon}</Text>
              <Button title="Select" onPress={() => handleSelectPlace(item)} />
            </View>
          )}
        />
      )}
    </View>
  );
}

// ... (styles and searchPlaces function remain the same)

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  input: {
    marginTop: 50,
    height: 50,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  error: {
    color: 'red',
    textAlign: 'center',
    marginBottom: 15,
  },
  result: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  resultDetails: {
    fontSize: 16,
    color: '#666',
  },
  loading: {
    marginVertical: 20,
  },
});

// Function to search places
const searchPlaces = async (query) => {
  try {
    const response = await axios.get('https://nominatim.openstreetmap.org/search', {
      headers: {
        'User-Agent': 'ai-travel-planner/1.0',
      },
      params: {
        q: query,
        format: 'json',
        limit: 10,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error searching places:', error);
    throw error;
  }
};
