import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./EditEvent.css";

function EditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [eventData, setEventData] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    imageUrl: "",
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  // Fetch event by ID
  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await axios.get(`https://hotel-backend-rho.vercel.app/api/events/${id}`);
        const ev = res.data;
        setEventData({
          title: ev.title,
          description: ev.description,
          date: ev.date.split("T")[0],
          location: ev.location,
          imageUrl: ev.imageUrl || "",
        });
      } catch (err) {
        console.error("Error fetching event:", err);
        toast.error("Failed to fetch event!");
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [id]);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEventData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle file selection
  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  // Handle form submit
  const handleUpdate = async (e) => {
    e.preventDefault();
    setUpdating(true);

    const formData = new FormData();
    formData.append("title", eventData.title);
    formData.append("description", eventData.description);
    formData.append("date", eventData.date);
    formData.append("location", eventData.location);

    if (selectedFile) formData.append("image", selectedFile);

    try {
      await axios.put(`https://hotel-backend-rho.vercel.app/api/events/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Event updated successfully!");
      navigate("/dashboard/show-event");
    } catch (err) {
      console.error("Update error:", err);
      toast.error("Failed to update event!");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <p>Loading event data...</p>;

  return (
    <section className="edit-event-section">
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />
      <h2>Edit Event</h2>
      <form className="edit-event-form" onSubmit={handleUpdate}>
        <label>Title</label>
        <input
          type="text"
          name="title"
          value={eventData.title}
          onChange={handleChange}
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          value={eventData.description}
          onChange={handleChange}
          required
        />

        <label>Date</label>
        <input
          type="date"
          name="date"
          value={eventData.date}
          onChange={handleChange}
          required
        />

        <label>Location</label>
        <input
          type="text"
          name="location"
          value={eventData.location}
          onChange={handleChange}
          required
        />

        <label>Current Image</label>
        {eventData.imageUrl && (
          <img
            src={
              eventData.imageUrl.startsWith("http")
                ? eventData.imageUrl
                : `https://hotel-backend-rho.vercel.app${eventData.imageUrl}`
            }
            alt="Event"
            className="current-image"
          />
        )}

        <label>Change Image</label>
        <input type="file" onChange={handleFileChange} />

        <button type="submit" disabled={updating}>
          {updating ? "Updating..." : "Update Event"}
        </button>
      </form>
    </section>
  );
}

export default EditEvent;
