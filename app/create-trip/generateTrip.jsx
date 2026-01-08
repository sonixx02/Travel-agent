import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useCreateTrip } from '../../context/CreateTripContext';
import { useRouter } from "expo-router";
import { GlobalGeminiModel } from '../../configs/AiModel';
import { doc, setDoc } from 'firebase/firestore'; 
import { auth, db } from '../../configs/FirebaseConfig';
import { Ionicons } from '@expo/vector-icons';

export default function GenerateTrip() {
  const { tripData } = useCreateTrip();
  const user = auth.currentUser;
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    const generateAndSendPrompt = async () => {
      if (!tripData) {
        setError('No trip data found. Please start over.');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        // Validate trip data
        if (!tripData.selectedPlace) {
          throw new Error('Please select a destination');
        }
        if (!tripData.startDate || !tripData.endDate) {
          throw new Error('Please select travel dates');
        }
        if (!tripData.budget) {
          throw new Error('Please select a budget');
        }

        // Simulate processing delay
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Create a unique document ID using the current timestamp
        const docId = (Date.now()).toString();
        
        // Construct a static "response" object based on user input
        const staticTripResult = {
          tripName: `Trip to ${tripData?.selectedPlace?.display_name || 'Unknown'}`,
          budget: tripData?.budget,
          travelers: tripData?.travelerCount,
          dates: {
            start: tripData?.startDate,
            end: tripData?.endDate
          },
          location: tripData?.selectedPlace,
          isStatic: true
        };

        // Store the tripData directly in Firestore
        await setDoc(doc(db, "UserTrip", docId), {
          userEmail: user?.email || 'anonymous',
          tripData: tripData,
          responseData: staticTripResult,
          createdAt: new Date().toISOString()
        });

        setSaveSuccess(true);
        
        // Navigate after brief success message
        setTimeout(() => {
          router.push('/(tabs)/mytrip');
        }, 1000);
        
      } catch (error) {
        console.error("Error saving trip data:", error);
        setError(error.message || 'Failed to save trip. Please try again.');
        setLoading(false);
      }
    };

    generateAndSendPrompt();
  }, [tripData]);

  const generatePrompt = () => {
    const { budget, startDate, endDate, selectedPlace, travelerCount } = tripData;

    return `Create a comprehensive travel itinerary based on the following details:

    - **Budget**: ${budget}
    - **Start Date**: ${startDate}
    - **End Date**: ${endDate}
    - **Destination**: ${selectedPlace ? selectedPlace.display_name : 'Not specified'}
    - **Number of Travelers**: ${travelerCount ? travelerCount.people : 'Not specified'}
    - **Travelers' Description**: ${travelerCount ? travelerCount.desc : 'Not specified'}

    Please include the following information and provide your response in a valid JSON format:
  
    1. **Flight Details**:
       - Cheapest Flight Options (including URLs of flight booking websites)
       - Airline Suggestions (including URLs of airline websites)
       - Departure and Arrival Times
       - Layover Information
  
    2. **Accommodation Recommendations**:
       - Budget-Friendly Hotels or Lodgings (including URLs of hotel websites or booking platforms)
       - Amenities Offered (including specific accessibility features)
       - Proximity to the Destination (including URLs of any online maps or resources used)
  
    3. **Activities and Sightseeing**:
       - Suggested Attractions (including detailed accessibility features and URLs)
       - Family-Friendly Options (including URLs for relevant websites or resources)
       - Dining Recommendations (including accessibility features and URLs)
  
    4. **Transportation**:
       - Local Transport Options (including accessibility features and URLs for relevant websites)
       - Airport Transfers (including accessibility features and URLs for transfer service websites)
  
    5. **Best Times to Visit**:
       - Weather Conditions (including URLs for weather websites or travel guides)
       - Special Events or Festivals (including URLs for event information websites)
  
    6. **Accessibility Information**:
       - Wheelchair Accessibility (including URLs for resources)
       - Visual and Hearing Impairment Services (including URLs for organizations offering these services)
       - Medical Facilities (including URLs for medical facility websites)
  
    7. **Safety Features**:
       - Local emergency services or hotlines (including phone numbers or URLs)
       - Apps or services for disabled tourists (including URLs for app stores or websites)
  
    For each major attraction, accommodation, or point of interest, please include a URL for a descriptive image that showcases its accessibility features or general appearance.
  
    Ensure to tailor each section with specific details and recommendations based on the destination and travel preferences, with a focus on accessibility and inclusivity for disabled travelers.
  
    IMPORTANT: Your entire response must be a valid JSON object.
    `;
  };

  if (error) {
    return (
      <View style={styles.container}>
        <Ionicons name="alert-circle-outline" size={60} color="#FF4D4D" />
        <Text style={styles.errorHeading}>Oops!</Text>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity 
          style={styles.retryButton}
          onPress={() => router.back()}
        >
          <Text style={styles.retryButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (saveSuccess) {
    return (
      <View style={styles.container}>
        <Ionicons name="checkmark-circle-outline" size={80} color="#4CAF50" />
        <Text style={styles.successText}>Trip Saved Successfully!</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Creating Your Trip...</Text>
      <ActivityIndicator size="large" color="#7300e6" style={styles.loader} />
      <Text style={styles.subtext}>We're saving your travel plans...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    fontFamily: 'outfit-bold',
  },
  loader: {
    marginBottom: 30,
  },
  subtext: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    fontFamily: 'outfit',
  },
  errorHeading: {
    fontSize: 28,
    fontFamily: 'outfit-bold',
    color: '#FF4D4D',
    marginTop: 20,
    marginBottom: 10,
  },
  errorText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
    fontFamily: 'outfit',
    paddingHorizontal: 20,
  },
  retryButton: {
    backgroundColor: '#7300e6',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 12,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'outfit-medium',
  },
  successText: {
    fontSize: 24,
    fontFamily: 'outfit-bold',
    color: '#4CAF50',
    marginTop: 20,
    textAlign: 'center',
  },
});

