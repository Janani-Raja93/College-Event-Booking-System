import React from "react";
import { useLocation } from 'react-router-dom';

const Confirmation = () => {
  const location = useLocation();
  const {
    eventId,
    eventName,
    date,
    time,
    venue,
    amount,
    paymentMode,
    paymentDetails
  } = location.state || {};

  const bookingRef = `EVT${eventId}${Math.floor(Math.random() * 10000)}`;

  if (!eventId) return <p>Event not found.</p>;  

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #e0f7fa, #ffe0b2)',
      padding: '5rem',
      marginLeft:'595px'
    }}>
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '12px',
        boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
        maxWidth: '600px',
        width: '100%',
        padding: '2.5rem',
        fontFamily: `'Segoe UI', sans-serif`
      }}>
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ color: '#4CAF50', marginBottom: '0.25rem' }}>🎉 Booking Confirmed!</h2>
          <p style={{ fontSize: '1rem', color: '#555' }}>Thank you for your booking. Here are your event details:</p>
        </div>

        <div style={{
          backgroundColor: '#fafafa',
          padding: '1.25rem',
          borderRadius: '10px',
          border: '1px solid #ddd'
        }}>
          <h3 style={{ marginBottom: '0.5rem', color: '#333' }}>📌 Event Summary</h3>
          <p><strong>Event Name:</strong> {eventName }</p>
          <p><strong>Event ID:</strong> {eventId }</p>
          <p><strong>Booking Ref:</strong> {bookingRef}</p>
          <p><strong>Date:</strong> {date } ⏰ <strong>Time:</strong> {time || "N/A"}</p>
          <p><strong>Venue:</strong> {venue }</p>
          <p><strong>Total Paid:</strong> ₹{amount}</p>
        </div>

        <div style={{
          backgroundColor: '#f1f8e9',
          padding: '1.25rem',
          marginTop: '1.5rem',
          borderRadius: '10px',
          border: '1px solid #c5e1a5'
        }}>
          <h3 style={{ marginBottom: '0.5rem', color: '#33691e' }}>💳 Payment Information</h3>
          <p><strong>Payment Mode:</strong> {paymentMode || "N/A"}</p>

          {paymentMode === "UPI" && (
            <p><strong>UPI ID:</strong> {paymentDetails?.upiId || "Not Provided"}</p>
          )}

          {paymentMode === "Card" && (
            <>
              <p><strong>Card:</strong> **** **** **** {paymentDetails?.cardNumber?.slice(-4) || "XXXX"}</p>
              <p><strong>Expiry:</strong> {paymentDetails?.expiry || "N/A"}</p>
            </>
          )}

          {paymentMode === "Cash" && (
            <p><em>🪙 Please carry cash to pay at the event venue.</em></p>
          )}
        </div>

        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <button
            onClick={() => window.print()}
            style={{
              backgroundColor: '#2196F3',
              color: '#fff',
              padding: '12px 28px',
              border: 'none',
              borderRadius: '6px',
              fontSize: '16px',
              cursor: 'pointer',
              transition: '0.3s ease'
            }}
          >
            🖨️ Print Ticket
          </button>
        </div>

        <p style={{
          marginTop: '2rem',
          textAlign: 'center',
          fontSize: '0.9rem',
          color: '#777'
        }}>
         Need help? Reach us at <span style={{ color: '#2196F3', textDecoration: 'underline' }}>support@events.com</span>
</p>
      </div>
    </div>
  );
};

export default Confirmation;
