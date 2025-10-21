import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Modal from 'react-modal';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './BookingForm.css';

const BookingForm = () => {
  const [form, setForm] = useState({
    guestName: '',
    email: '',
    phone: '',
    roomType: 'Single',
    checkIn: '',
    checkOut: '',
    guests: 1
  });
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!token) {
      toast.warning("Please login first to make a booking!");
      setTimeout(() => navigate("/login"), 1500);
    } else {
      setForm(prev => ({ ...prev, guestName: user?.name || "", email: user?.email || "" }));
    }
  }, [token, user, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  // open modal for verification
  const handleBookNow = (e) => {
    e.preventDefault();
    setIsModalOpen(true);
  };

  const handlePay = async () => {
    setLoading(true);
    try {
      await axios.post('https://hotel-backend-rho.vercel.app/api/bookings', {
        ...form,
        guests: Number(form.guests)
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Booking created successfully!');
      setIsModalOpen(false);
      navigate('/bookings');
    } catch (err) {
      console.error(err.response || err);
      toast.error(err.response?.data?.message || 'Error creating booking');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="booking-form-container">
      <h2>New Booking</h2>
      <form onSubmit={handleBookNow} className="booking-form">
        {/* Form fields same as before */}
        <div className="form-row">
          <div className="form-group">
            <label>Guest Name</label>
            <input name="guestName" value={form.guestName} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} required />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Phone</label>
            <input name="phone" value={form.phone} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Room Type</label>
            <select name="roomType" value={form.roomType} onChange={handleChange}>
              <option>Single</option>
              <option>Double</option>
              <option>Suite</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Check-in</label>
            <input type="date" name="checkIn" value={form.checkIn} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Check-out</label>
            <input type="date" name="checkOut" value={form.checkOut} onChange={handleChange} required />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Guests</label>
            <input type="number" min="1" name="guests" value={form.guests} onChange={handleChange} />
          </div>
        </div>

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? 'Processing...' : 'Book Now'}
        </button>
      </form>

      {/* Verification Modal */}
      <Modal
        isOpen={isModalOpen}
        onRequestClose={handleBack}
        contentLabel="Verify Booking"
        className="modal"
        overlayClassName="overlay"
      >
        <h2>Verify Your Booking</h2>
        <div className="modal-content">
          <p><strong>Guest Name:</strong> {form.guestName}</p>
          <p><strong>Email:</strong> {form.email}</p>
          <p><strong>Phone:</strong> {form.phone}</p>
          <p><strong>Room Type:</strong> {form.roomType}</p>
          <p><strong>Check-in:</strong> {form.checkIn}</p>
          <p><strong>Check-out:</strong> {form.checkOut}</p>
          <p><strong>Guests:</strong> {form.guests}</p>
        </div>
        <div className="modal-buttons">
          <button onClick={handleBack} className="back-btn">Back</button>
          <button onClick={handlePay} className="pay-btn" disabled={loading}>
            {loading ? 'Saving...' : 'Pay'}
          </button>
        </div>
      </Modal>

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
    </div>
  );
};

export default BookingForm;
