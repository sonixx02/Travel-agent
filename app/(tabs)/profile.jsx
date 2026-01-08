import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { auth } from '../../configs/FirebaseConfig';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function Profile() {
  const user = auth.currentUser;
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await auth.signOut();
      router.replace('/auth/sign-in'); // Redirect to login
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Profile</Text>

      <View style={styles.profileCard}>
        <View style={styles.avatarContainer}>
             <Ionicons name="person-circle-outline" size={80} color="#ccc" />
        </View>
        
        <View style={styles.infoContainer}>
            <Text style={styles.label}>Email</Text>
            <Text style={styles.value}>{user?.email || 'Guest User'}</Text>
            
            <Text style={styles.label}>User ID</Text>
            <Text style={styles.value}>{user?.uid || 'N/A'}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
        <Ionicons name="log-out-outline" size={24} color="#fff" style={{marginLeft: 10}} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    backgroundColor: '#fff',
    paddingTop: 50
  },
  headerTitle: {
    fontFamily: 'outfit-bold',
    fontSize: 30,
    marginBottom: 30
  },
  profileCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: 15,
    padding: 20,
    marginBottom: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  avatarContainer: {
    marginBottom: 20
  },
  infoContainer: {
    width: '100%',
    paddingHorizontal: 10
  },
  label: {
    fontFamily: 'outfit',
    fontSize: 14,
    color: '#888',
    marginTop: 10
  },
  value: {
    fontFamily: 'outfit-medium',
    fontSize: 18,
    color: '#333',
    marginBottom: 5
  },
  logoutButton: {
    backgroundColor: '#FF4D4D',
    padding: 15,
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  logoutText: {
    fontFamily: 'outfit-medium',
    color: '#fff',
    fontSize: 18
  }
});
