import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './EventsList.css';

const events = [
  {
    id: 1,
    title: 'Tech Fest',
    venue: 'Anna University, Chennai',
    date: '05-12-2025',
    time: '10:00 AM',
    image: '/src/assets/techfest.jpg',
  },
  {
    id: 2,
    title: 'Cultural Fiesta',
    venue: 'PSG College, Coimbatore',
    date: '10-12-2025',
    time: '2:00 PM',
    image: '/src/assets/cultural.jpg',
  },
  {
    id: 3,
    title: 'Hackathon 5.0',
    venue: 'VIT, Vellore',
    date: '12-12-2025',
    time: '9:00 AM',
    image: '/src/assets/hackathon.jpg',
  },
  {
    id: 4,
    title: 'Science Expo',
    venue: 'SRM University, Chennai',
    date: '15-12-2025',
    time: '11:00 AM',
    image: '/src/assets/expo.jpg',
  },
  {
    id: 5,
    title: 'Management Meet',
    venue: 'IIM Trichy',
    date: '17-12-2025',
    time: '1:00 PM',
    image: '/src/assets/meet.jpg',
  },
  {
    id: 6,
    title: 'Robotics Show',
    venue: 'SASTRA University',
    date: '20-12-2025',
    time: '4:00 PM',
    image: '/src/assets/robotics.jpg',
  },
  {
    id: 7,
    title: 'Entrepreneurship Summit',
    venue: 'Kumaraguru College, Coimbatore',
    date: '22-12-2025',
    time: '3:00 PM',
    image: '/src/assets/summit.jpg',
  },
  {
    id: 8,
    title: 'Greenathon',
    venue: 'Madurai Kamaraj University',
    date: '24-12-2025',
    time: '5:00 PM',
    image: '/src/assets/green.jpg',
  },
  {
    id: 9,
    title: 'AI Workshop',
    venue: 'IIITDM Kancheepuram',
    date: '26-12-2025',
    time: '10:00 AM',
    image: '/src/assets/ai.jpg',
  },
  {
    id: 10,
    title: 'Startup Conclave',
    venue: 'TCE Madurai',
    date: '27-12-2025',
    time: '1:00 PM',
    image: '/src/assets/startup.jpg',
  },
  {
    id: 11,
    title: 'Cloud Computing Seminar',
    venue: 'Amrita University, Coimbatore',
    date: '28-12-2025',
    time: '11:00 AM',
    image: '/src/assets/cloud.jpg',
  },
  {
    id: 12,
    title: 'Quiz Mania',
    venue: 'SSN College, Chennai',
    date: '29-12-2025',
    time: '2:30 PM',
    image: '/src/assets/quiz.jpg',
  },
  {
    id: 13,
    title: 'Gaming Tournament',
    venue: 'KCG College, Chennai',
    date: '30-12-2025',
    time: '3:00 PM',
    image: '/src/assets/gaming.jpg',
  },
  {
    id: 14,
    title: 'Code Sprint',
    venue: 'SIT, Trichy',
    date:  '31-12-2025',
    time: '9:00 AM',
    image: '/src/assets/code.jpg',
  },
  {
    id: 15,
    title: 'IoT Innovations',
    venue: 'Velammal Institute, Chennai',
    date: '02-01-2026',
    time: '10:30 AM',
    image: '/src/assets/iot.jpg',
  },
  {
    id: 16,
    title: 'Cyber Security Meet',
    venue: 'Bannari Amman Institute',
    date: '03-01-2026',
    time: '12:00 PM',
    image: '/src/assets/cyber.jpg',
  },
  {
    id: 17,
    title: 'Design Thinking Workshop',
    venue: 'SNS College of Technology',
    date: '04-01-2026',
    time: '1:00 PM',
    image: '/src/assets/design.jpg',
  },
  {
    id: 18,
    title: 'App Dev Bootcamp',
    venue: 'Sri Sairam Engineering College',
    date: '05-01-2026',
    time: '11:00 AM',
    image: '/src/assets/appdev.jpg',
  },
  {
    id: 19,
    title: 'Eco Awareness Drive',
    venue: 'Mepco Schlenk Engineering College',
    date: '06-01-2026',
    time: '10:00 AM',
    image: '/src/assets/eco.jpg',
  },
  {
    id: 20,
    title: 'Photography Contest',
    venue: 'Vels University',
    date: '07-01-2026',
    time: '3:30 PM',
    image: '/src/assets/photo.jpg',
  },
  {
    id: 21,
    title: 'Dance Battle',
    venue: 'Jeppiaar Engineering College',
    date: '08-01-2026',
    time: '2:00 PM',
    image: '/src/assets/dance.jpg',
  },
  {
    id: 22,
    title: 'Drama Night',
    venue: 'Hindustan Institute of Tech',
    date: '09-01-2026',
    time: '6:00 PM',
    image: '/src/assets/drama.jpg',
  },
  {
    id: 23,
    title: 'Data Science Expo',
    venue: 'Karpagam College, Coimbatore',
    date: '10-01-2026',
    time: '10:00 AM',
    image: '/src/assets/data.jpg',
  },
  {
    id: 24,
    title: 'Mechanical Marvels',
    venue: 'P.S.N.A College of Engineering',
    date: '11-01-2026',
    time: '1:30 PM',
    image: '/src/assets/mech.jpg',
  },
  {
    id: 25,
    title: 'Tech Debate',
    venue: 'Rajalakshmi Engineering College',
    date: '12-01-2026',
    time: '11:00 AM',
    image: '/src/assets/debate.jpg',
  },
  {
    id: 26,
    title: 'AI Art Competition',
    venue: 'VIT Chennai',
    date: '13-01-2026',
    time: '12:00 PM',
    image: '/src/assets/aiart.jpg',
  },
  {
    id: 27,
    title: 'Public Speaking Finals',
    venue: 'SRM Easwari College',
    date: '14-01-2026',
    time: '10:00 AM',
    image: '/src/assets/speaking.jpg',
  },
  {
    id: 28,
    title: 'Food Festival',
    venue: 'Christ College, Chennai',
    date: '15-01-2026',
    time: '12:00 PM',
    image: '/src/assets/food.jpg',
  },
];

const EventsList = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const eventsPerPage = 12;

  const handleBookNow = (eventId) => {
    navigate(`/details/${eventId}`);
  };

  const indexOfLastEvent = currentPage * eventsPerPage;
  const indexOfFirstEvent = indexOfLastEvent - eventsPerPage;
  const currentEvents = events.slice(indexOfFirstEvent, indexOfLastEvent);
  const totalPages = Math.ceil(events.length / eventsPerPage);

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  return (
  
    <div className="events-container">
      <h2 className="events-heading">🎓 December 2025 – Tamil Nadu College Events</h2>
      <div className="events-grid">
        {currentEvents.map((event) => (
          <div key={event.id} className="event-card">
            <img src={event.image} alt={event.title} className="event-image" />
            <div className="event-info">
              <h3>{event.title}</h3>
              <p><strong>📍 Venue:</strong> {event.venue}</p>
              <p><strong>📅 Date:</strong> {event.date}</p>
              <p><strong>⏰ Time:</strong> {event.time}</p>
              <button onClick={() => handleBookNow(event.id)}>Book Now</button>
          
            </div>
          </div>
        ))}
      </div>

      <div className="pagination-controls">
         <h1>
        <button onClick={handlePrev} disabled={currentPage === 1}>Previous</button>
      
        <span>Page {currentPage} of {totalPages}</span>
       
        <button onClick={handleNext} disabled={currentPage === totalPages}>Next</button>
     </h1>
      </div>
    </div>
  );
};

export default EventsList;
