import React, { useState } from 'react';
import { View, Text, StyleSheet, ToastAndroid, Button } from 'react-native';
import CalendarPicker from 'react-native-calendar-picker';
import { useCreateTrip } from '../../context/CreateTripContext';
import { format } from 'date-fns'; // Import the format function from date-fns
import { useRouter } from "expo-router";

export default function SelectDates() {
  const [selectedStartDate, setSelectedStartDate] = useState(null);
  const [selectedEndDate, setSelectedEndDate] = useState(null);
  const { tripData, setTripData } = useCreateTrip();
  const router = useRouter();

  const onDateChange = (date, type) => {
    if (type === 'START_DATE') {
      setSelectedStartDate(date);
      ToastAndroid.show('Start Date Selected: ' + format(date, 'yyyy-MM-dd'), ToastAndroid.SHORT);
    } else {
      setSelectedEndDate(date);
      ToastAndroid.show('End Date Selected: ' + format(date, 'yyyy-MM-dd'), ToastAndroid.SHORT);
    }
  };

  const handleContinue = () => {
    if (selectedStartDate && selectedEndDate) {
      setTripData({
        ...tripData,
        startDate: format(selectedStartDate, 'yyyy-MM-dd'),
        endDate: format(selectedEndDate, 'yyyy-MM-dd')
      });
      router.push('/create-trip/selectBudget'); // Replace 'nextPage' with the actual next page route
    } else {
      ToastAndroid.show('Please select both start and end dates.', ToastAndroid.SHORT);
    }
  };

  const handleReset = () => {
    setSelectedStartDate(null);
    setSelectedEndDate(null);
    ToastAndroid.show('Dates Reset', ToastAndroid.SHORT);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Select Your Travel Dates</Text>
      <CalendarPicker
        startFromMonday={true}
        allowRangeSelection={true}
        minDate={new Date()}
        onDateChange={onDateChange}
        selectedStartDate={selectedStartDate}
        selectedEndDate={selectedEndDate}
        todayBackgroundColor="#f2e6ff"
        selectedDayColor="#7300e6"
        selectedDayTextColor="#FFFFFF"
        textStyle={styles.calendarText}
      />
      {selectedStartDate && (
        <Text style={styles.dateText}>
          Start Date: {format(selectedStartDate, 'yyyy-MM-dd')}
        </Text>
      )}
      {selectedEndDate && (
        <Text style={styles.dateText}>
          End Date: {format(selectedEndDate, 'yyyy-MM-dd')}
        </Text>
      )}
      <View style={styles.buttonContainer}>
        <Button
          title="Continue"
          onPress={handleContinue}
          disabled={!selectedStartDate || !selectedEndDate}
        />
      </View>
      <View style={styles.buttonContainer}>
        <Button
          title="Reset Dates"
          onPress={handleReset}
          color="#ff6347" // Optional: change color to differentiate from the Continue button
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
  },
  calendarText: {
    color: '#000000',
  },
  dateText: {
    fontSize: 18,
    color: '#333333',
    marginTop: 20,
    textAlign: 'center',
  },
  buttonContainer: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
});
