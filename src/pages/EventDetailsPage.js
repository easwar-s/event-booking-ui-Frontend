import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import './PageStyles.css'; // We will create this CSS file next

const EventDetailsPage = () => {
    const { id } = useParams(); // Gets the event ID from the URL
    const navigate = useNavigate();
    const [event, setEvent] = useState(null);
    const [tickets, setTickets] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const response = await api.get(`/events/${id}`);
                setEvent(response.data);
            } catch (err) {
                setError('Failed to load event details.');
            } finally {
                setLoading(false);
            }
        };
        fetchEvent();
    }, [id]);

    const handleBooking = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            alert('Please log in to book tickets.');
            navigate('/login');
            return;
        }

        try {
            const bookingRequest = {
                eventId: event.id,
                ticketsBooked: tickets
            };
            await api.post('/bookings', bookingRequest);
            alert('Booking successful!');
            navigate('/my-bookings'); // Redirect to their bookings page
        } catch (err) {
            alert('Booking failed. There may not be enough tickets available.');
            console.error('Booking error:', err);
        }
    };

    if (loading) return <p>Loading event...</p>;
    if (error) return <p className="error-message">{error}</p>;
    if (!event) return <p>Event not found.</p>;

    return (
        <div className="page-container">
            <div className="details-card">
                <h2>{event.name}</h2>
                <p><strong>Description:</strong> {event.description}</p>
                <p><strong>Location:</strong> {event.location}</p>
                <p><strong>Date:</strong> {new Date(event.eventDate).toLocaleString()}</p>
                <p><strong>Tickets Available:</strong> {event.availableTickets}</p>
                <hr />
                <div className="booking-section">
                    <h3>Book Your Tickets</h3>
                    <div className="ticket-input">
                        <label htmlFor="tickets">Number of Tickets:</label>
                        <input
                            id="tickets"
                            type="number"
                            min="1"
                            max={event.availableTickets}
                            value={tickets}
                            onChange={(e) => setTickets(Number(e.target.value))}
                        />
                    </div>
                    <button onClick={handleBooking} className="book-now-button">
                        Book Now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EventDetailsPage;