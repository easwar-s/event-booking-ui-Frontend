import React, { useState, useEffect } from 'react';
import api from '../services/api';
import './PageStyles.css'; // Reuse the same CSS file

const MyBookingsPage = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const response = await api.get('/bookings/my-bookings');
                setBookings(response.data);
            } catch (err) {
                setError('Failed to load your bookings. Please ensure you are logged in.');
            } finally {
                setLoading(false);
            }
        };
        fetchBookings();
    }, []);

    if (loading) return <p>Loading your bookings...</p>;
    if (error) return <p className="error-message">{error}</p>;

    return (
        <div className="page-container">
            <h2>My Bookings</h2>
            {bookings.length === 0 ? (
                <p>You have not booked any events yet.</p>
            ) : (
                <div className="bookings-list">
                    {bookings.map((booking) => (
                        <div key={booking.bookingId} className="booking-card">
                            <h3>{booking.eventName}</h3>
                            <p><strong>Tickets Booked:</strong> {booking.ticketsBooked}</p>
                            <p><strong>Booking Time:</strong> {new Date(booking.bookingTime).toLocaleString()}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyBookingsPage;