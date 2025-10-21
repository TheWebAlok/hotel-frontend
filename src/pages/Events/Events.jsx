import React, { useEffect, useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Events.css";

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEvents = async () => {
    try {
      const res = await axios.get("https://hotel-backend-rho.vercel.app/api/events");
      setEvents(res.data);
    } catch (err) {
      console.error("Error fetching events:", err);
      toast.error("Failed to load events!", { position: "top-right" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <section className="events-section">
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />
      <h2 className="events-title">Upcoming Events</h2>

      {loading ? (
        <p className="loading-text">Loading events...</p>
      ) : events.length === 0 ? (
        <p className="no-events">No events available</p>
      ) : (
        <div className="events-container">
          {events.map((event) => (
            <div key={event._id} className="event-card">
              {event.imageUrl && (
                <img
                  src={
                    event.imageUrl.startsWith("http")
                      ? event.imageUrl
                      : `https://hotel-backend-rho.vercel.app${event.imageUrl}`
                  }
                  alt={event.title}
                  className="event-image"
                />
              )}
              <div className="event-content">
                <h3>{event.title}</h3>
                <p>{event.description}</p>
                <p className="event-date">
                  {new Date(event.date).toLocaleDateString("en-IN", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
                <p className="event-location">{event.location}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Events;
