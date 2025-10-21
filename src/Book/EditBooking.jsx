import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import "./EditBooking.css";

const EditBooking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    guestName: '',
    email: '',
    phone: '',
    roomType: 'Single',
    checkIn: '',
    checkOut: '',
    guests: 1
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const res = await axios.get(`https://hotel-backend-rho.vercel.app/api/bookings/${id}`);
        const b = res.data;
        setForm({
          guestName: b.guestName,
          email: b.email,
          phone: b.phone,
          roomType: b.roomType,
          checkIn: b.checkIn.split('T')[0],
          checkOut: b.checkOut.split('T')[0],
          guests: b.guests
        });
      } catch (err) {
        console.error(err);
        toast.error('Error fetching booking');
      } finally {
        setLoading(false);
      }
    };
    fetchBooking();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await axios.put(`https://hotel-backend-rho.vercel.app/api/bookings/${id}`, {
        ...form,
        guests: Number(form.guests)
      });
      toast.success('Booking updated successfully!');
      navigate('/bookings');
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Error updating booking');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Loading booking...</p>;

  return (
    <div className="booking-form-container">
      <h2>Edit Booking</h2>
      <form onSubmit={handleSubmit} className="booking-form">
        <div className="form-row">
          <input name="guestName" value={form.guestName} onChange={handleChange} required />
          <input type="email" name="email" value={form.email} onChange={handleChange} required />
        </div>
        <div className="form-row">
          <input name="phone" value={form.phone} onChange={handleChange} />
          <select name="roomType" value={form.roomType} onChange={handleChange}>
            <option>Single</option>
            <option>Double</option>
            <option>Suite</option>
          </select>
        </div>
        <div className="form-row">
          <input type="date" name="checkIn" value={form.checkIn} onChange={handleChange} required />
          <input type="date" name="checkOut" value={form.checkOut} onChange={handleChange} required />
        </div>
        <div className="form-row">
          <input type="number" min="1" name="guests" value={form.guests} onChange={handleChange} />
        </div>
        <button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Update Booking'}</button>
      </form>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default EditBooking;
