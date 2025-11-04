import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import { useAuthContext } from '../context/AuthContext';

const HotelDetailScreen = ({ route, navigation }) => {
  const { hotel } = route.params;
  const { user } = useAuthContext();
  const [reviews, setReviews] = useState([
    { id: '1', user: 'John D.', rating: 5, text: 'Amazing hotel with great service!' },
    { id: '2', user: 'Sarah M.', rating: 4, text: 'Beautiful location and clean rooms.' },
  ]);

  const handleBookNow = () => {
    if (!user) {
      Alert.alert(
        'Sign In Required',
        'Please sign in to book a room',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Sign In', onPress: () => navigation.navigate('Auth') }
        ]
      );
      return;
    }
    navigation.navigate('Booking', { hotel });
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={hotel.image} style={styles.hotelImage} />
      <View style={styles.content}>
        <Text style={styles.hotelName}>{hotel.name}</Text>
        <Text style={styles.location}>{hotel.location}</Text>
        <Text style={styles.rating}>⭐ {hotel.rating} (124 reviews)</Text>
        <Text style={styles.price}>${hotel.price}/night</Text>
        
        <TouchableOpacity 
          style={[styles.bookButton, !user && styles.bookButtonDisabled]} 
          onPress={handleBookNow}
        >
          <Text style={styles.bookButtonText}>Book Now</Text>
        </TouchableOpacity>

        <View style={styles.reviewsSection}>
          <Text style={styles.sectionTitle}>Reviews</Text>
          {reviews.map((review) => (
            <View key={review.id} style={styles.reviewCard}>
              <Text style={styles.reviewUser}>{review.user}</Text>
              <Text style={styles.reviewRating}>{'⭐'.repeat(review.rating)}</Text>
              <Text style={styles.reviewText}>{review.text}</Text>
            </View>
          ))}
          <TouchableOpacity 
            style={styles.addReviewButton}
            onPress={() => user ? navigation.navigate('AddReview', { hotel }) : null}
          >
            <Text style={styles.addReviewText}>Add Review</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};