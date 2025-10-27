import React from 'react';
import Hero from '../components/Hero';
import EventList from '../components/EventList';
import { Link } from 'react-router-dom';
import '../components/EventList.css'; // Import the new CSS

const HomePage = () => {
    const token = localStorage.getItem('token');

    return (
        <div>
            <Hero />
            
            <div id="upcoming-events" className="events-section">
                <h2>Upcoming Events</h2>

                {/* Conditionally show a login prompt if the user isn't logged in */}
                {!token && (
                    <p className="login-prompt">
                        Please <Link to="/login">login</Link> to create new events.
                    </p>
                )}

                <EventList />
            </div>
        </div>
    );
};

export default HomePage;