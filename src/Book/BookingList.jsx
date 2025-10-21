import React, { useEffect, useState } from 'react';
import api from '../api';
import { ToastContainer, toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.css';
import './BookingList.css';

const BookingList = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchBookings = async () => {
    try {
      const res = await api.get('/bookings');
      setBookings(res.data);
    } catch (err) {
      console.error(err);
      toast.error('Error fetching bookings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this booking?')) return;
    try {
      await api.delete(`/bookings/${id}`);
      setBookings(bookings.filter(b => b._id !== id));
      toast.success('Booking deleted successfully');
    } catch (err) {
      console.error(err);
      toast.error('Error deleting booking');
    }
  };

  if (loading) return <p style={{ textAlign: 'center', marginTop: '20px' }}>Loading...</p>;
  if (!bookings.length) return <p style={{ textAlign: 'center', marginTop: '20px' }}>No bookings yet.</p>;

  return (
    <div className="booking-container">
      <h2>Bookings</h2>
      <ul className="booking-list">
        {bookings.map(b => (
          <li key={b._id} className="booking-item">
            <strong>{b.guestName}</strong> — {b.roomType}
            <div className="booking-details">
            <b>Check in Date:-</b>   {new Date(b.checkIn).toLocaleDateString()} ➜ <b>Check out Date:-</b> {new Date(b.checkOut).toLocaleDateString()} <br />
              <b>Guests:</b> {b.guests} <br /> <b>Email:</b> {b.email} <br /> <b>Phone:</b> {b.phone} <br />
              <small> <b>Booked:</b> {new Date(b.createdAt).toLocaleString()}</small>
            </div>
            <div className="booking-actions">
              <button onClick={() => navigate(`/edit-booking/${b._id}`)}>Edit</button>
              <button onClick={() => handleDelete(b._id)}  style={{marginLeft: "2%"}}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default BookingList;
