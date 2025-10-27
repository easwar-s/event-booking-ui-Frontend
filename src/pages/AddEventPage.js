import React from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import EventForm from '../components/EventForm'; // Import your form component
import './PageStyles.css'; // This line applies all the styles

const AddEventPage = () => {
    const navigate = useNavigate();

    // This function receives data from EventForm and makes the API call
    const handleCreateEvent = async (eventData) => {
        try {
            await api.post('/events', eventData);
            alert('Event created successfully!');
            navigate('/'); // Redirect to home or event list after creation
        } catch (error) {
            console.error('Failed to create event:', error);
            alert('Failed to add event. Make sure you are logged in.');
        }
    };

    return (
        <div className="page-container">
            {/* The EventForm component will automatically use the new styles */}
            <EventForm onCreate={handleCreateEvent} />
        </div>
    );
};

export default AddEventPage;