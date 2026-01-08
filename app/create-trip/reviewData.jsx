import React from 'react';
import { View, Text, StyleSheet, Button, Alert, Image } from 'react-native';
import { useCreateTrip } from '../../context/CreateTripContext';
import { useRouter } from "expo-router";

export default function ReviewData() {
  const { tripData } = useCreateTrip();
  const router = useRouter();

  const handleBuildTrip = () => {
    Alert.alert('Trip Created', 'Your trip has been successfully built!');
    router.push('/create-trip/generateTrip'); // Replace with your desired route
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Review Your Trip</Text>

      <View style={styles.reviewContainer}>
        <Text style={styles.reviewItem}>
          <Text style={styles.label}>Destination:</Text> {tripData.selectedPlace.display_name}
        </Text>
        <Text style={styles.reviewItem}>
          <Text style={styles.label}>Traveling:</Text> {tripData.travelerCount.desc}
        </Text>
        <Text style={styles.reviewItem}>
          <Text style={styles.label}>Start Date:</Text> {tripData.startDate}
        </Text>
        <Text style={styles.reviewItem}>
          <Text style={styles.label}>End Date:</Text> {tripData.endDate}
        </Text>
        <Text style={styles.reviewItem}>
          <Text style={styles.label}>Budget:</Text> {tripData.budget}
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Build My Trip"
          onPress={handleBuildTrip}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333333',
  },
  reviewContainer: {
    marginBottom: 30,
    padding: 20,
    borderRadius: 10,
    backgroundColor: '#f9f9f9',
  },
  reviewItem: {
    fontSize: 18,
    color: '#333333',
    marginBottom: 10,
  },
  label: {
    fontWeight: 'bold',
    color: '#7300e6',
  },
  buttonContainer: {
    marginTop: 30,
    paddingHorizontal: 20,
  },
});
