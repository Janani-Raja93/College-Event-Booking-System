import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import events from "./eventsData";

const  Details = () => {
  const { eventId } = useParams();
  const event = events.find((e) => e.id === parseInt(eventId));
  const navigate = useNavigate();

  const handleProceed = () => {
  navigate(`/booking/${eventId}`);
};

  if (!event) return <p>Event not found.</p>;

  return (
    <div
      style={{
        padding: "5rem",
        marginLeft: "595px",
        height: "100vh",
        background: "linear-gradient(195deg, #e0f7fa, #ffe0b2)",
        boxShadow: "0px 0px 10px rgba(0,0,0,0.1)",
        borderRadius: "20px",
      }}
    >
      <h1>{event.title}</h1>
      <p><strong>Title:</strong> {event.title}</p>
      <p><strong>Date:</strong> {event.date}</p>
      <p><strong>Time:</strong> {event.time}</p>
      <p><strong>Venue:</strong> {event.venue}</p>
      <p><strong>Team Members:</strong> {event.teamMembers}</p>
      <p><strong>Total Rounds:</strong> {event.rounds}</p>
      <h4>Rules:</h4>
      <ul>
        {event.rules.map((rule, index) => (
          <li key={index}>{rule}</li>
        ))}
      </ul>
      <button
        onClick={handleProceed}
        style={{
          padding: "10px 20px",
          display: "block",
          margin: "50px auto 0",
          backgroundColor: "#007bff",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Proceed to Booking
      </button>
    </div>
  );
};

export default Details;