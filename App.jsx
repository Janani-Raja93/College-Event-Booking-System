import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Welcome from './Component/Welcome.jsx';
import Login from './Component/Login.jsx';
import Register from './Component/Register.jsx';
import EventsList from './Component/EventsList.jsx';
import EventDetails from './Component/EventDetails.jsx'; 
import Booking from './Component/Booking.jsx';
import Confirmation from './Component/Confirmation.jsx';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/events" element={<EventsList />} />
        <Route path="/details/:eventId" element={<EventDetails />} />
        <Route path="/booking/:eventId" element={<Booking />} />
        <Route path="/confirmation" element={<Confirmation />} />
      </Routes>
    </Router>
  );
}

export default App;