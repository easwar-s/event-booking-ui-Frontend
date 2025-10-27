import React, { useState } from 'react';

const EventForm = ({ onCreate }) => {
    // This uses 'name' to match your Java backend
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState('');
    const [location, setLocation] = useState('');
    const [totalTickets, setTotalTickets] = useState(100);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name || !description || !date) return;

        const eventData = {
            name, // Use 'name' here
            description,
            eventDate: new Date(date).toISOString(),
            location,
            totalTickets,
        };
        
        onCreate(eventData);

        // Reset form fields
        setName('');
        setDescription('');
        setDate('');
        setLocation('');
        setTotalTickets(100);
    };

    return (
        <form onSubmit={handleSubmit} style={{
            display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: 400, margin: '0 auto 32px auto', background: '#f1f5f9', padding: 24, borderRadius: 12, boxShadow: '0 2px 8px rgba(99,102,241,0.08)'
        }}>
            <h3 style={{ marginBottom: 8, color: '#6366f1' }}>Add New Event</h3>
            <input
                type="text"
                placeholder="Event Name"
                value={name}
                onChange={e => setName(e.target.value)}
                required
                style={{ padding: 10, borderRadius: 6, border: '1px solid #cbd5e1' }}
            />
            <textarea
                placeholder="Description"
                value={description}
                onChange={e => setDescription(e.target.value)}
                required
                style={{ padding: 10, borderRadius: 6, border: '1px solid #cbd5e1', minHeight: 60 }}
            />
            <input
                type="datetime-local" // Use 'datetime-local' for date and time
                value={date}
                onChange={e => setDate(e.target.value)}
                required
                style={{ padding: 10, borderRadius: 6, border: '1px solid #cbd5e1' }}
            />
            <input
                type="text"
                placeholder="Location"
                value={location}
                onChange={e => setLocation(e.target.value)}
                style={{ padding: 10, borderRadius: 6, border: '1px solid #cbd5e1' }}
            />
            <input
                type="number"
                placeholder="Total Tickets"
                value={totalTickets}
                min={1}
                onChange={e => setTotalTickets(Number(e.target.value))}
                style={{ padding: 10, borderRadius: 6, border: '1px solid #cbd5e1' }}
            />
            <button type="submit" style={{ background: 'linear-gradient(90deg, #06b6d4 0%, #6366f1 100%)', color: '#fff', padding: '10px 0', border: 'none', borderRadius: 6, fontWeight: 600, fontSize: 16, cursor: 'pointer' }}>Add Event</button>
        </form>
    );
};

export default EventForm;