import React from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';
import BookingList from './components/BookingList';

function App() {
  return (
    <div className="App">
      {/* This component handles all the pop-up success/error messages */}
      <ToastContainer position="top-right" autoClose={3000} />
      
      <header className="app-header" style={{ padding: '20px', backgroundColor: '#2c3e50', color: 'white', textAlign: 'center' }}>
        <h1>Cafe Event & Catering Dashboard</h1>
      </header>
      
      <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
        <h2>Manage Bookings</h2>
        <BookingList />
      </main>
    </div>
  );
}

export default App;