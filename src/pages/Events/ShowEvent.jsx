import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./ShowEvent.css";

function ShowEvent() {
  const [eventd, setEventd] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch all events
  const fetchEventd = async () => {
    try {
      const res = await axios.get("https://hotel-backend-rho.vercel.app/api/events");
      setEventd(res.data);
    } catch (err) {
      console.error("Error fetching events:", err);
      toast.error("Failed to load events!", { position: "top-right" });
    } finally {
      setLoading(false);
    }
  };

  // Delete event
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;
    try {
      await axios.delete(`https://hotel-backend-rho.vercel.app/api/events/${id}`);
      setEventd(eventd.filter((ev) => ev._id !== id));
      toast.success("Event deleted successfully!");
    } catch (err) {
      console.error("Error deleting event:", err);
      toast.error("Failed to delete event!");
    }
  };
  // Edit event (redirect to edit page)
  const handleEdit = (id) => {
    navigate(`/dashboard/edit-event/${id}`);
  };

  useEffect(() => {
    fetchEventd();
  }, []);

  return (
    <section className="showevent-section">
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />
      <h2 className="showevent-title">All Eventd</h2>

      {loading ? (
        <p className="loading-text">Loading eventd...</p>
      ) : eventd.length === 0 ? (
        <p className="no-events">No eventd available</p>
      ) : (
        <div className="showevent-container">
          {eventd.map((ev) => (
            <div key={ev._id} className="showevent-card">
              {ev.imageUrl && (
                <img
                  src={
                    ev.imageUrl.startsWith("http")
                      ? ev.imageUrl
                      : `https://hotel-backend-rho.vercel.app${ev.imageUrl}`
                  }
                  alt={ev.title}
                  className="showevent-image"
                />
              )}
              <div className="showevent-content">
                <h3>{ev.title}</h3>
                <p>{ev.description}</p>
                <p className="showevent-date">
                  {new Date(ev.date).toLocaleDateString("en-IN", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
                <p className="showevent-location">{ev.location}</p>

                {/* Edit & Delete buttons */}
                <div className="showevent-actions">
                  <button
                    className="btn-edit"
                    onClick={() => handleEdit(ev._id)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(ev._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default ShowEvent;
