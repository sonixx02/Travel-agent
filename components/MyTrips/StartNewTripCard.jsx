import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import React from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Colors } from './../../constants/Colors';
import { useRouter } from 'expo-router';

export default function StartNewTripCard() {
    const router = useRouter();
  return (
    <View style={styles.container}>
      <Ionicons name="airplane-outline" size={60} color={Colors.primary} />
      <Text style={styles.title}>Ready for a new adventure?</Text>
      <Text style={styles.subtitle}>Plan your next trip with ease.</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={()=>router.push('/create-trip/searchPlace')}
      >
        <Text style={styles.buttonText}>Start a New Trip</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.dark,
    marginVertical: 10,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.dark,
    textAlign: 'center',
    marginBottom: 20,
  },
  button: {
    backgroundColor: 'black',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 30, // Curved button
  },
  buttonText: {
    color: 'white', // Ensure this is 'white' or '#FFFFFF'
    fontSize: 16,
    fontWeight: 'bold',
  },
});
