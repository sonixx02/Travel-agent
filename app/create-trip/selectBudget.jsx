import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Button, ToastAndroid } from 'react-native';
import { useCreateTrip } from '../../context/CreateTripContext';
import { useRouter } from "expo-router";

export default function selectBudget() {
  const [selectedBudget, setSelectedBudget] = useState(null);
  const { tripData, setTripData } = useCreateTrip();
  const router = useRouter();

  const handleBudgetSelect = (budget) => {
    setSelectedBudget(budget);
    ToastAndroid.show(`${budget} budget selected`, ToastAndroid.SHORT);
  };

  const handleContinue = () => {
    if (selectedBudget) {
      setTripData({
        ...tripData,
        budget: selectedBudget,
      });
      router.push('/create-trip/reviewData'); // Replace 'nextPage' with the actual next page route
    } else {
      ToastAndroid.show('Please select a budget option.', ToastAndroid.SHORT);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Choose Your Budget</Text>
      <Text style={styles.description}>
        Select a budget option that suits your travel preferences. This will help us tailor your experience to your needs.
      </Text>

      <View style={styles.optionsContainer}>
        <TouchableOpacity
          style={[styles.option, selectedBudget === 'Cheap' && styles.selectedOption]}
          onPress={() => handleBudgetSelect('Cheap')}
        >
          <Text style={styles.optionText}>Cheap</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.option, selectedBudget === 'Medium' && styles.selectedOption]}
          onPress={() => handleBudgetSelect('Medium')}
        >
          <Text style={styles.optionText}>Medium</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.option, selectedBudget === 'High' && styles.selectedOption]}
          onPress={() => handleBudgetSelect('High')}
        >
          <Text style={styles.optionText}>High</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Continue"
          onPress={handleContinue}
          disabled={!selectedBudget}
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
  description: {
    fontSize: 16,
    color: '#666666',
    marginBottom: 30,
    textAlign: 'center',
  },
  optionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  option: {
    flex: 1,
    paddingVertical: 15,
    marginHorizontal: 5,
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedOption: {
    backgroundColor: '#7300e6',
  },
  optionText: {
    fontSize: 18,
    color: '#333333',
  },
  buttonContainer: {
    marginTop: 30,
    paddingHorizontal: 20,
  },
});
