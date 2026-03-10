import BookingForm from './BookingForm';
import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import { toast } from 'react-toastify';

const BookingList = () => {
    const [bookings, setBookings] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingBooking, setEditingBooking] = useState(null);

    // Fetch data from your Express backend
    const fetchBookings = async () => {
        try {
            const response = await api.get('/');
            setBookings(response.data);
        } catch (error) {
            console.error("Error fetching data:", error);
            toast.error("Could not load bookings from the database.");
        }
    };

    // Run this function as soon as the component loads
    useEffect(() => {
        fetchBookings();
    }, []);

    // Handle deleting a booking
    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this booking?")) {
            try {
                await api.delete(`/${id}`);
                toast.success("Booking deleted successfully!");
                fetchBookings(); // Refresh the table automatically
            } catch (error) {
                console.error("Error deleting booking:", error);
                toast.error("Failed to delete the booking.");
            }
        }
    };

    // Assignment Requirement: Calculate days until service
    const calculateDaysUntilService = (bookingDate) => {
        const today = new Date();
        const eventDate = new Date(bookingDate);
        
        // Reset times so we are strictly comparing dates
        today.setHours(0, 0, 0, 0);
        eventDate.setHours(0, 0, 0, 0);
        
        const differenceInTime = eventDate.getTime() - today.getTime();
        const differenceInDays = Math.ceil(differenceInTime / (1000 * 3600 * 24));
        
        if (differenceInDays < 0) return "Past";
        if (differenceInDays === 0) return "Today";
        return `${differenceInDays} day(s)`;
    };

    // Format the date nicely for the table
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString();
    };

    return (
        <div style={{ marginTop: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <h3>Current Bookings</h3>
                <button 
                    style={{ padding: '10px 15px', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
                    onClick={() => {
                        setEditingBooking(null);
                        setShowForm(true);
                    }}
                >
                    + Add New Booking
                </button>
            </div>

            {showForm && (
                <BookingForm 
                    onBookingAdded={fetchBookings} 
                    onCancel={() => setShowForm(false)}
                    initialData={editingBooking} 
                />
            )}

            {bookings.length === 0 ? (
                <p>No bookings found. Time to add one!</p>
            ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ backgroundColor: '#f2f2f2', borderBottom: '2px solid #ddd' }}>
                            <th style={{ padding: '12px' }}>Customer Name</th>
                            <th style={{ padding: '12px' }}>Service Type</th>
                            <th style={{ padding: '12px' }}>Date & Time</th>
                            <th style={{ padding: '12px' }}>Days Until Service</th>
                            <th style={{ padding: '12px' }}>Status</th>
                            <th style={{ padding: '12px' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bookings.map((booking) => (
                            <tr key={booking.booking_id} style={{ borderBottom: '1px solid #ddd' }}>
                                <td style={{ padding: '12px' }}>{booking.customer_name}</td>
                                <td style={{ padding: '12px' }}>{booking.service_type}</td>
                                <td style={{ padding: '12px' }}>
                                    {formatDate(booking.booking_date)} <br/> 
                                    <small>{booking.booking_time}</small>
                                </td>
                                <td style={{ padding: '12px', fontWeight: 'bold', color: '#e67e22' }}>
                                    {calculateDaysUntilService(booking.booking_date)}
                                </td>
                                <td style={{ padding: '12px' }}>{booking.status}</td>
                                <td style={{ padding: '12px' }}>
                                    <button 
                                        onClick={() => {
                                            setEditingBooking(booking);
                                            setShowForm(true);
                                        }}
                                        style={{ marginRight: '10px', padding: '5px 10px', backgroundColor: '#f39c12', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                                    >
                                        Edit
                                    </button>
                                    <button 
                                        onClick={() => handleDelete(booking.booking_id)}
                                        style={{ padding: '5px 10px', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default BookingList;