import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator, RefreshControl } from "react-native";
import React, { useState, useEffect, useCallback } from "react";
import { Ionicons } from "@expo/vector-icons";
import StartNewTripCard from "../../components/MyTrips/StartNewTripCard";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db, auth } from '../../configs/FirebaseConfig';
import { useRouter } from "expo-router";

export default function MyTrip() {
  const [userTrips, setUserTrips] = useState([]);
  const [expandedTripId, setExpandedTripId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const user = auth.currentUser;
  const router = useRouter();

  const fetchUserTrips = useCallback(async () => {
    if (user) {
      try {
        setError(null);
        const q = query(collection(db, "UserTrip"), where("userEmail", "==", user.email));
        const querySnapshot = await getDocs(q);
        const trips = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));
        // Sort by creation date (newest first)
        trips.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setUserTrips(trips);
      } catch (err) {
        setError(err.message || 'Failed to load trips');
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    } else {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchUserTrips();
  }, [fetchUserTrips]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchUserTrips();
  };

  const toggleExpand = (id) => {
    setExpandedTripId(expandedTripId === id ? null : id);
  };

  const handleAddNewTrip = () => {
    router.push('/create-trip/searchPlace');
  };

  const getDestinationName = (place) => {
    if (!place?.display_name) return 'Unknown Destination';
    const parts = place.display_name.split(',');
    return parts.slice(0, 2).join(',');
  };

  const renderTripCard = ({ item }) => {
    const isExpanded = expandedTripId === item.id;
    const destination = getDestinationName(item.tripData?.selectedPlace);
  
    return (
      <TouchableOpacity 
        onPress={() => toggleExpand(item.id)} 
        style={styles.tripCard}
        activeOpacity={0.7}
      >
        {/* Header with Icon */}
        <View style={styles.cardHeader}>
          <View style={styles.iconContainer}>
            <Ionicons name="airplane" size={24} color="#7300e6" />
          </View>
          <View style={styles.headerText}>
            <Text style={styles.tripTitle} numberOfLines={2}>
              {destination}
            </Text>
            <Text style={styles.dateText}>
              {item.tripData?.startDate || 'TBD'} - {item.tripData?.endDate || 'TBD'}
            </Text>
          </View>
          <Ionicons 
            name={isExpanded ? "chevron-up" : "chevron-down"} 
            size={24} 
            color="#888" 
          />
        </View>

        {/* Quick Info Chips */}
        <View style={styles.chipsContainer}>
          <View style={styles.chip}>
            <Ionicons name="wallet-outline" size={14} color="#7300e6" />
            <Text style={styles.chipText}>{item.tripData?.budget || 'No budget'}</Text>
          </View>
          <View style={styles.chip}>
            <Ionicons name="people-outline" size={14} color="#7300e6" />
            <Text style={styles.chipText}>{item.tripData?.travelerCount?.people || '1'} travelers</Text>
          </View>
        </View>

        {/* Expanded Details */}
        {isExpanded && (
          <View style={styles.expandedSection}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Traveler Type:</Text>
              <Text style={styles.detailValue}>{item.tripData?.travelerCount?.desc || 'Not specified'}</Text>
            </View>
            
            {item.tripData?.selectedPlace?.lat && (
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Coordinates:</Text>
                <Text style={styles.detailValue}>
                  {parseFloat(item.tripData.selectedPlace.lat).toFixed(4)}, {parseFloat(item.tripData.selectedPlace.lon).toFixed(4)}
                </Text>
              </View>
            )}

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Created:</Text>
              <Text style={styles.detailValue}>
                {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'Unknown'}
              </Text>
            </View>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  // Error State
  if (error && !loading) {
    return (
      <View style={styles.centerContainer}>
        <Ionicons name="alert-circle-outline" size={60} color="#FF4D4D" />
        <Text style={styles.errorTitle}>Something went wrong</Text>
        <Text style={styles.errorMessage}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={fetchUserTrips}>
          <Text style={styles.retryButtonText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerText}>My Trips</Text>
          <Text style={styles.headerSubtext}>{userTrips.length} trip{userTrips.length !== 1 ? 's' : ''} planned</Text>
        </View>
        <TouchableOpacity style={styles.addButton} onPress={handleAddNewTrip}>
          <Ionicons name="add" size={28} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Content */}
      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#7300e6" />
          <Text style={styles.loadingText}>Loading your trips...</Text>
        </View>
      ) : userTrips.length === 0 ? (
        <StartNewTripCard />
      ) : (
        <FlatList
          data={userTrips}
          renderItem={renderTripCard}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={['#7300e6']}
              tintColor="#7300e6"
            />
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    paddingTop: 55,
    backgroundColor: '#fff',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  headerText: {
    fontSize: 32,
    fontFamily: 'outfit-bold',
    color: '#333',
  },
  headerSubtext: {
    fontSize: 14,
    fontFamily: 'outfit',
    color: '#888',
    marginTop: 2,
  },
  addButton: {
    backgroundColor: '#7300e6',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#7300e6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  listContainer: {
    paddingBottom: 20,
  },
  tripCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 18,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#eee',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#f0e6ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  headerText: {
    flex: 1,
  },
  tripTitle: {
    fontSize: 18,
    fontFamily: 'outfit-bold',
    color: '#333',
  },
  dateText: {
    fontSize: 13,
    fontFamily: 'outfit',
    color: '#888',
    marginTop: 2,
  },
  chipsContainer: {
    flexDirection: 'row',
    marginTop: 15,
    gap: 10,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0e6ff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 5,
  },
  chipText: {
    fontSize: 12,
    fontFamily: 'outfit-medium',
    color: '#7300e6',
  },
  expandedSection: {
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  detailRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 14,
    fontFamily: 'outfit-medium',
    color: '#888',
    width: 110,
  },
  detailValue: {
    fontSize: 14,
    fontFamily: 'outfit',
    color: '#333',
    flex: 1,
  },
  loadingText: {
    marginTop: 15,
    fontSize: 16,
    fontFamily: 'outfit',
    color: '#888',
  },
  errorTitle: {
    marginTop: 15,
    fontSize: 20,
    fontFamily: 'outfit-bold',
    color: '#333',
  },
  errorMessage: {
    marginTop: 8,
    fontSize: 14,
    fontFamily: 'outfit',
    color: '#888',
    textAlign: 'center',
  },
  retryButton: {
    marginTop: 20,
    backgroundColor: '#7300e6',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 10,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'outfit-medium',
  },
});
