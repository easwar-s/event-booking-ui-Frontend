import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
        // Reload the page to ensure all user state is fully cleared
        window.location.reload(); 
    };

    return (
        <nav className="navbar">
            <div className="nav-brand">
                {/* This "Event Booker" title also acts as a home link */}
                <Link to="/">Event Booker</Link>
            </div>
            <div className="nav-links">
                {/* This "Events" link is now always visible */}
                <Link to="/">Home</Link>
                <Link to="/">Events</Link>
                
                
                {token ? (
                    // Links to show ONLY when the user IS logged in
                    <>
                        <Link to="/my-bookings">My Bookings</Link>
                        <Link to="/add-event">Add Event</Link>
                        <button onClick={handleLogout} className="logout-button">Logout</button>
                    </>
                ) : (
                    // Links to show ONLY when the user IS NOT logged in
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;