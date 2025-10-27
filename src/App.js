import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import EventDetailsPage from './pages/EventDetailsPage'; // Import
import MyBookingsPage from './pages/MyBookingsPage';   // Import
import Navbar from './components/Navbar';                 // Import
import AddEventPage from './pages/AddEventPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar /> {/* Use the Navbar component */}
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/event/:id" element={<EventDetailsPage />} /> {/* Add new route */}
            <Route path="/my-bookings" element={<MyBookingsPage />} />   {/* Add new route */}
            <Route path="/add-event" element={<AddEventPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;