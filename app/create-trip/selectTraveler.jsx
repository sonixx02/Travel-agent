import { View, Text, StyleSheet, FlatList, TouchableOpacity, Button } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useNavigation } from 'expo-router';
import OptionCard from '../../components/CreateTrip/OptionCard';
import Options from '../../constants/Options'; // Import the options data
import { useCreateTrip } from '../../context/CreateTripContext';
import { useRouter } from "expo-router";

export default function SelectTraveler() {
  const router = useRouter();
  const navigation = useNavigation();
  const [selectedTraveler, setSelectedTraveler] = useState(null);
  const { tripData, setTripData } = useCreateTrip();

  useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      headerTransparent: true,
      headerTitle: "",
    });
  }, [navigation]);

  const handleSelectOption = (item) => {
    setSelectedTraveler(item); // Set the complete item
    console.log('Selected Option:', item);
  };

  const handleContinue = () => {
    if (selectedTraveler) {
      setTripData({
        ...tripData,
        travelerCount: selectedTraveler,
      });
      router.push('/create-trip/selectDates'); // Replace with the next page route
    } else {
      console.log('Please select a traveler.');
    }
  };

  const renderOption = ({ item }) => (
    <TouchableOpacity onPress={() => handleSelectOption(item)}>
      <OptionCard id={item.id} selectedTraveler={selectedTraveler?.id} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Who's Traveling?</Text>
      <Text style={styles.subHeading}>Choose your travelers</Text>
      <FlatList
        data={Options} // Use the Options array here
        renderItem={renderOption}
        keyExtractor={(item) => item.id.toString()}
      />
      <View style={styles.buttonContainer}>
        <Button
          title="Continue"
          onPress={handleContinue}
          disabled={!selectedTraveler}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 100, // Adjust for header
    paddingHorizontal: 20,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subHeading: {
    fontSize: 18,
    color: 'gray',
    marginBottom: 20,
  },
  buttonContainer: {
    marginTop: 30,
    paddingHorizontal: 20,
  },
});
