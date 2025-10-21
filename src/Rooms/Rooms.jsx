import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Rooms.css";

export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("token"); // check login

  // Fetch rooms from backend
  const fetchRooms = async () => {
    try {
      const res = await axios.get("https://hotel-backend-rho.vercel.app/api/rooms");
      setRooms(res.data); // res.data is array of rooms
    } catch (err) {
      console.error("Error fetching rooms:", err);
      setRooms([]);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  // Pass the selected room to RoomBooking
  const handleBook = (room) => {
    if (!token) {
      toast.warning("Please login first to book a room!");
      setTimeout(() => navigate("/login"), 1500); // redirect after toast
      return;
    }
    navigate("/room-booking", { state: room }); // pass room data
  };

  return (
    <section id="rooms" className="rooms-section">
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />
      <h2 className="rooms-title">Our Rooms</h2>
      <div className="rooms-container">
        {rooms.length > 0 ? (
          rooms.map((room) => (
            <div className="room-card" key={room._id}>
              <img src={room.imageUrl} alt={room.roomType} className="room-image" />
              <div className="room-content">
                <h3>{room.roomType}</h3>
                <p>{room.description}</p>
                <span className="room-price">₹{room.price} / Night</span>
                {/* Pass room to handleBook */}
                <button className="book-btn" onClick={() => handleBook(room)}>
                  Book Now
                </button>
              </div>
            </div>
          ))
        ) : (
          <p style={{ textAlign: "center", width: "100%" }}>No rooms available</p>
        )}
      </div>
    </section>
  );
}
