import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Link } from 'react-router-dom';

const EventList = () => {
    const [events, setEvents] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const response = await api.get('/events');
                setEvents(response.data);
            } catch (err) {
                setError('Failed to fetch events. You may need to log in.');
                console.error("Error fetching events:", err);
            }
        };
        fetchEvents();
    }, []);

    if (error) {
        return <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>;
    }

    return (
        <div className="event-list">
            {events.length > 0 ? (
                events.map(event => (
                    <div key={event.id} className="event-card">
                        <h3>{event.name}</h3>
                        <p><strong>Location:</strong> {event.location}</p>
                        <p><strong>Date:</strong> {new Date(event.eventDate).toLocaleDateString()}</p>
                        <p><strong>Available Tickets:</strong> {event.availableTickets}</p>
                        <Link to={`/event/${event.id}`} className="details-link">View Details</Link>
                    </div>
                ))
            ) : (
                <p style={{ textAlign: 'center' }}>No upcoming events found.</p>
            )}
        </div>
    );
};

export default EventList;