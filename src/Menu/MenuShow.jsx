import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./MenuShow.css";

function MenuShow() {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    try {
      const res = await fetch("https://hotel-backend-rho.vercel.app/api/menus");
      if (!res.ok) throw new Error("Failed to fetch menu items");
      const data = await res.json();
      setMenuItems(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;
    try {
      const res = await fetch(`https://hotel-backend-rho.vercel.app/api/menus/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete menu item");
      alert("Item deleted successfully!");
      fetchMenu();
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <p className="loading">Loading menu...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="menu-show-container">
      <h1>Menu Items</h1>
      <div className="menu-items">
        {menuItems.length === 0 && <p>No menu items available.</p>}
        {menuItems.map((item) => (
          <div key={item._id} className="menu-card">
            {item.image && (
              <img
                src={`https://hotel-backend-rho.vercel.app${item.image}`}
                alt={item.name}
                className="menu-image"
              />
            )}
            <h3>{item.name}</h3>
            <p><strong>Price:</strong> ₹{item.price}</p>
            {item.description && <p>{item.description}</p>}

            <div className="menu-actions">
              <button
                className="edit-btn"
                onClick={() => navigate(`/menu/edit/${item._id}`)}
              >
                Edit
              </button>
              <button
                className="delete-btn"
                onClick={() => handleDelete(item._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MenuShow;
