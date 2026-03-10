import React, { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import { toast } from 'react-toastify';

const BookingForm = ({ onBookingAdded, onCancel, initialData }) => {
    const [formData, setFormData] = useState({
        customer_name: '',
        service_type: '',
        assigned_staff: '',
        booking_date: '',
        booking_time: '',
        service_description: '',
        service_fee: '',
        status: 'Scheduled'
    });

    // If we clicked "Edit", fill the form with the existing data
    useEffect(() => {
        if (initialData) {
            // Format the database date perfectly for the HTML date picker
            const formattedDate = new Date(initialData.booking_date).toISOString().split('T')[0];
            setFormData({
                ...initialData,
                booking_date: formattedDate
            });
        }
    }, [initialData]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validations
        const selectedDate = new Date(formData.booking_date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (selectedDate < today) {
            toast.error("Error: Booking date cannot be in the past!");
            return;
        }

        if (parseFloat(formData.service_fee) < 0) {
            toast.error("Error: Service fee cannot be negative!");
            return;
        }

        // Send data to backend (either PUT for edit, or POST for new)
        try {
            if (initialData) {
                await api.put(`/${initialData.booking_id}`, formData);
                toast.success("Booking updated successfully!");
            } else {
                await api.post('/', formData);
                toast.success("Booking successfully added!");
            }
            onBookingAdded(); 
            onCancel(); 
        } catch (error) {
            console.error("Error submitting form:", error);
            toast.error("Failed to save booking. Please try again.");
        }
    };

    return (
        <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px', marginBottom: '20px', backgroundColor: '#fdfdfd' }}>
            <h3 style={{ marginTop: 0 }}>{initialData ? 'Edit Booking' : 'Add New Booking'}</h3>
            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '15px', gridTemplateColumns: '1fr 1fr' }}>
                <input type="text" name="customer_name" placeholder="Customer Name *" required value={formData.customer_name} onChange={handleChange} style={{ padding: '10px' }} />
                <input type="text" name="service_type" placeholder="Service Type *" required value={formData.service_type} onChange={handleChange} style={{ padding: '10px' }} />
                <input type="text" name="assigned_staff" placeholder="Assigned Staff *" required value={formData.assigned_staff} onChange={handleChange} style={{ padding: '10px' }} />
                <input type="number" name="service_fee" placeholder="Service Fee ($) *" required min="0" step="0.01" value={formData.service_fee} onChange={handleChange} style={{ padding: '10px' }} />
                <input type="date" name="booking_date" required value={formData.booking_date} onChange={handleChange} style={{ padding: '10px' }} />
                <input type="time" name="booking_time" required value={formData.booking_time} onChange={handleChange} style={{ padding: '10px' }} />
                
                <select name="status" value={formData.status} onChange={handleChange} style={{ padding: '10px' }}>
                    <option value="Scheduled">Scheduled</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                </select>
                
                <textarea name="service_description" placeholder="Description (Optional)" value={formData.service_description} onChange={handleChange} style={{ padding: '10px', gridColumn: 'span 2', minHeight: '60px' }} />
                
                <div style={{ gridColumn: 'span 2', display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                    <button type="button" onClick={onCancel} style={{ padding: '10px 15px', backgroundColor: '#95a5a6', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Cancel</button>
                    <button type="submit" style={{ padding: '10px 15px', backgroundColor: '#2ecc71', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                        {initialData ? 'Update Booking' : 'Save Booking'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default BookingForm;