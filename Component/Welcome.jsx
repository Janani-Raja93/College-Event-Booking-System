import React from 'react';
import { useNavigate } from 'react-router-dom';
import './welcome.css';

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="welcome-container">
      <div className="welcome-box">
        <h1>Welcome to EventBooking</h1>
        <p>Book your favorite college events with ease and style!</p>
        <div className="welcome-buttons">
          <button onClick={() => navigate('/login')}>Login</button>
          <button onClick={() => navigate('/register')}>Register</button>
        </div>
      </div>
    </div>
  );
}
