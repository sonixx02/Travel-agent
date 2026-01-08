import { View, Text, StyleSheet, Image } from 'react-native';
import React from 'react';
import Options from '../../constants/Options'; // Import the options data

export default function OptionCard({ id, selectedTraveler }) {
  // Find the option based on the id
  const option = Options.find(option => option.id === id);

  if (!option) {
    return null; // If no option found, return nothing
  }

  return (
    <View
      style={[
        styles.optionContainer,
        option.id === selectedTraveler && styles.selectedOption
      ]}
    >
      <Image source={{ uri: option.icon }} style={styles.icon} />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{option.title}</Text>
        <Text style={styles.desc}>{option.desc}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  optionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    marginBottom: 15,
  },
  selectedOption: {
    borderColor: 'blue', // Highlight color for the selected option
    borderWidth: 2,
  },
  icon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 15,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  desc: {
    fontSize: 14,
    color: 'gray',
  },
});
