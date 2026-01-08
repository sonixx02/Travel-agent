import { View, Text } from 'react-native';
import React, { useState } from 'react';
import { Tabs } from 'expo-router';
import  Ionicons  from '@expo/vector-icons/Ionicons';
import { Colors } from '@/constants/Colors'; // Ensure this path is correct and 'Colors.dark' exists


export default function TabLayout() {
  
  return (
    
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.dark // Reference to Colors.dark without quotes
      }}
    >
      <Tabs.Screen
        name="mytrip"
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="location-sharp" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="discover"
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="globe-sharp" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="person" size={24} color={color} />
          ),
        }}
      />
    </Tabs>
    
  );
}
