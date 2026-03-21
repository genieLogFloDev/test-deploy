import { useState, useEffect } from 'react';
import api from '../services/api';

export function useBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBookings = async () => {
    try {
      setError(null);
      setLoading(true);
      const data = await api.getBookings();
      setBookings(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch bookings');
    } finally {
      setLoading(false);
    }
  };

  const createBooking = async (bookingData) => {
    try {
      setError(null);
      const data = await api.createBooking(bookingData);
      setBookings(prev => [...prev, data.booking]);
      return { success: true, booking: data.booking };
    } catch (err) {
      const errorMessage = err.message || 'Failed to create booking';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  const updateBookingStatus = async (id, status) => {
    try {
      setError(null);
      await api.updateBookingStatus(id, status);
      setBookings(prev => 
        prev.map(booking => 
          booking.id === id ? { ...booking, status } : booking
        )
      );
      return { success: true };
    } catch (err) {
      const errorMessage = err.message || 'Failed to update booking';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return {
    bookings,
    loading,
    error,
    fetchBookings,
    createBooking,
    updateBookingStatus,
    refreshBookings: fetchBookings,
  };
}
