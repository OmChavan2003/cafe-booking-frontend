import axios from 'axios';

// This sets the base URL so React knows exactly where your Express server lives
const api = axios.create({
    baseURL: 'http://localhost:5000/api/bookings',
});

export default api;