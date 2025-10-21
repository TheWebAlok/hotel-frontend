import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./MenuOrder.css";

function MenuOrder() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const location = useLocation();
  const newOrderId = location.state?.orderId;

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await fetch("https://hotel-backend-rho.vercel.app/api/orders");
      if (!res.ok) throw new Error("Failed to fetch orders");
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (orderId, itemIndex, delta) => {
    const order = orders.find((o) => o._id === orderId);
    if (!order) return;

    const newItems = [...order.items];
    newItems[itemIndex].quantity += delta;
    if (newItems[itemIndex].quantity < 1) newItems[itemIndex].quantity = 1;

    const totalPrice = newItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    try {
      const res = await fetch(`https://hotel-backend-rho.vercel.app/api/orders/${orderId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: newItems, totalPrice }),
      });
      if (!res.ok) throw new Error("Failed to update order");
      toast.success("Order updated successfully!");
      fetchOrders();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const cancelOrder = async (orderId) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "Do you want to cancel this order?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, cancel it!",
      cancelButtonText: "No, keep it",
    });

    if (!result.isConfirmed) return;

    try {
      const res = await fetch(`https://hotel-backend-rho.vercel.app/api/orders/${orderId}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to cancel order");
      toast.success("Order cancelled successfully!");
      fetchOrders();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const loadRazorpay = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const payOrder = async (order) => {
    const res = await loadRazorpay();
    if (!res) {
      toast.error("Razorpay SDK failed to load");
      return;
    }

    const options = {
      key: "rzp_test_R7raQKFj1qN71z",
      amount: order.totalPrice * 100,
      currency: "INR",
      name: "Hotel Hariyali Retreat",
      description: "Order Payment",
      handler: function (response) {
        toast.success(
          `Payment Successful! Payment ID: ${response.razorpay_payment_id}`
        );
      },
      prefill: {
        name: "Customer Name",
        email: "customer@example.com",
        contact: "+91XXXXXXXXXX",
      },
      theme: { color: "#3399cc" },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  if (loading) return <p className="loading">Loading orders...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="order-container">
      <ToastContainer />
      <h1>Your Orders</h1>
      {newOrderId && (
        <p className="success">Your recent Order ID: {newOrderId}</p>
      )}

      {orders.length === 0 && <p>No orders placed yet.</p>}

      {orders.map((order) => (
        <div key={order._id} className="order-card">
          <h3>Order ID: {order._id}</h3>
          <p>
            <strong>Total Price:</strong> ₹{order.totalPrice}
          </p>
          <ul>
            {order.items.map((item, index) => (
              <li key={index} className="order-item">
                {item.image && (
                  <img
                    src={`hhttps://hotel-backend-rho.vercel.app${item.image}`}
                    alt={item.name}
                    className="order-item-image"
                  />
                )}
                <span>
                  {item.name} - ₹{item.price} x {item.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(order._id, index, 1)}
                >
                  +
                </button>
                <button
                  onClick={() => updateQuantity(order._id, index, -1)}
                >
                  -
                </button>
              </li>
            ))}
          </ul>
          <div className="order-buttons">
            <button
              className="btn-cancel"
              onClick={() => cancelOrder(order._id)}
            >
              Cancel
            </button>
            <button className="btn-pay" onClick={() => payOrder(order)}>
              Pay
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default MenuOrder;
