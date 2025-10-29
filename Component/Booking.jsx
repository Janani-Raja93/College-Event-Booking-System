import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import events from "./eventsData";

const eventAmounts = {
  1: 500,
  2: 750,
  3: 1000,
  4: 1200,
  5: 1500,
  6: 500,
  9: 750,
  13: 1000,
  16: 1200,
  19: 1500,
  10: 500,
  21: 750,
  23: 1000,
  27: 1200,
  26: 1500,
};

export default function Booking() {
  const { eventId } = useParams(); // corrected param name
  const navigate = useNavigate();

  const event = events.find((e) => e.id === parseInt(eventId));
  const amount = eventAmounts[eventId] || 600;

  const [paymentMode, setPaymentMode] = useState("");
  const [paymentDetails, setPaymentDetails] = useState({});

  const handleChange = (e) => {
    setPaymentDetails({
      ...paymentDetails,
      [e.target.name]: e.target.value,
    });
  };

  const handleConfirm = (e) => {
    e.preventDefault(); // prevent default form submission

    if (!event) return;

    navigate("/confirmation", {
      state: {
        eventId: event.id,
        eventName: event.title,
        date: event.date,
        time: event.time,
        venue: event.venue,
        amount: amount,
        paymentMode: paymentMode,
        paymentDetails: paymentDetails,
      },
    });
  };

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #e0f7fa, #ffe0b2)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        marginLeft: "595px",
        padding: "5rem",
      }}
    >
      <form
        onSubmit={handleConfirm}
        style={{
          background: "#fff",
          padding: "5rem",
          borderRadius: "12px",
          boxShadow: "0 6px 18px rgba(0, 0, 0, 0.1)",
          width: "100%",
          maxWidth: "420px",
        }}
      >
        <h3 style={{ color: "#e91e63" }}>
          🎟️ Book Event # {event ? event.title : ""}
        </h3>
        <h2 style={{ marginBottom: "1rem" }}>
          <strong>Total Amount:</strong> ₹{amount}
        </h2>

        <label style={{ fontWeight: "bold" }}>Payment Mode:</label>
        <select
          value={paymentMode}
          onChange={(e) => setPaymentMode(e.target.value)}
          required
          style={{
            width: "100%",
            padding: "0.5rem",
            marginBottom: "1rem",
            borderRadius: "6px",
          }}
        >
          <option value="">-- Select --</option>
          <option value="UPI">UPI</option>
          <option value="Card">Card</option>
          <option value="Cash">Cash</option>
        </select>

        {paymentMode === "UPI" && (
          <>
            <label>UPI ID:</label>
            <input
              type="text"
              name="upiId"
              placeholder="example@upi"
              onChange={handleChange}
              style={{
                width: "100%",
                marginBottom: "1rem",
                padding: "0.5rem",
                borderRadius: "6px",
              }}
              required
            />
          </>
        )}

        {paymentMode === "Card" && (
          <>
            <label>Card Number:</label>
            <input
              type="text"
              name="cardNumber"
              maxLength="16"
              placeholder="1234 5678 9012 3456"
              onChange={handleChange}
              style={{
                width: "100%",
                marginBottom: "0.5rem",
                padding: "0.5rem",
                borderRadius: "6px",
              }}
              required
            />
            <label>Expiry Date:</label>
            <input
              type="text"
              name="expiry"
              placeholder="MM/YY"
              onChange={handleChange}
              style={{
                width: "100%",
                marginBottom: "1rem",
                padding: "0.5rem",
                borderRadius: "6px",
              }}
              required
            />
          </>
        )}

        {paymentMode === "Cash" && (
          <p>
            <em>Please carry cash and pay at the venue.</em>
          </p>
        )}

        <button
          type="submit"
          style={{
            backgroundColor: "#007bff",
            color: "white",
            padding: "0.75rem",
            width: "100%",
            border: "none",
            borderRadius: "8px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          ✅ Confirm Booking
        </button>
      </form>
    </div>
  );
}
