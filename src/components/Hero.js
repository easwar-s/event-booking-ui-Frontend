import React from 'react';
import './Hero.css'; // We will create this CSS file next

const Hero = () => {
    // This function scrolls the page down to the events section
    const handleViewEventsClick = () => {
        const eventsSection = document.getElementById('upcoming-events');
        if (eventsSection) {
            eventsSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="hero-container">
            <h1 className="hero-title">Welcome to Event Booking System</h1>
            <p className="hero-subtitle">
                Discover, book, and manage your favorite events with ease. Fast, simple, and secure.
            </p>
            <button onClick={handleViewEventsClick} className="hero-button">
                View Events
            </button>
        </div>
    );
};

export default Hero;