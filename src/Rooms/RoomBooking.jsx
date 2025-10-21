import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./RoomBooking.css";

export default function RoomBooking() {
  const location = useLocation();
  const navigate = useNavigate();
  const room = location.state; // received from Rooms

  const [showForm, setShowForm] = useState(false); // toggle for customer form
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    contact: "",
  });

  if (!room) {
    return (
      <div>
        <p>No room selected. Please go back and select a room.</p>
        <button onClick={() => navigate("/rooms")}>Back to Rooms</button>
      </div>
    );
  }

  // Open Razorpay with customer details
  const processPayment = () => {
    const options = {
      key: "rzp_test_R7raQKFj1qN71z",
      amount: room.price * 100,
      currency: "INR",
      name: "Maa Computers",
      description: `Booking for ${room.roomType}`,
      handler: function (response) {
        toast.success(
          `Payment Successful!\nPayment ID: ${response.razorpay_payment_id}\nRoom: ${room.roomType}\nAmount: ₹${room.price}`,
          { autoClose: 5000 }
        );
      },
      prefill: {
        name: customer.name,
        email: customer.email,
        contact: customer.contact,
      },
      theme: {
        color: "#3399cc",
      },
    };

    const rzp = new window.Razorpay(options);

    rzp.on("payment.failed", function (response) {
      toast.error(`Payment Failed: ${response.error.description}`, { autoClose: 5000 });
    });

    rzp.open();
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!customer.name || !customer.email || !customer.contact) {
      toast.warning("Please fill all details!");
      return;
    }
    processPayment(); // proceed to payment after filling form
  };

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "2rem auto",
        padding: "1rem",
        border: "1px solid #ccc",
        borderRadius: "10px",
      }}
    >
      <ToastContainer position="top-right" newestOnTop autoClose={3000} />
      <h2>Booking: {room.roomType}</h2>
      <img
        src={room.imageUrl}
        alt={room.roomType}
        style={{ width: "100%", borderRadius: "10px" }}
      />
      <p>{room.description}</p>
      <h3>Price: ₹{room.price} / Night</h3>

      {!showForm ? (
        <button
          onClick={() => setShowForm(true)}
          style={{ padding: "10px 20px", marginTop: "1rem" }}
        >
          Proceed to Payment
        </button>
      ) : (
        <form
          onSubmit={handleFormSubmit}
          style={{
            marginTop: "1rem",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          <input
            type="text"
            placeholder="Full Name"
            value={customer.name}
            onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={customer.email}
            onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
            required
          />
          <input
            type="tel"
            placeholder="Phone Number"
            value={customer.contact}
            onChange={(e) =>
              setCustomer({ ...customer, contact: e.target.value })
            }
            required
          />
          <button type="submit" style={{ padding: "10px 20px" }}>
            Pay ₹{room.price}
          </button>
        </form>
      )}
    </div>
  );
}
