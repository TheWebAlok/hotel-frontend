import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Menu.css";

function Menu() {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [filter, setFilter] = useState("All");

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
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

    fetchMenu();
  }, []);

  const handleOrder = async (item) => {
    if (!token) {
      navigate("/login");
      return;
    }

    setPlacingOrder(true);
    try {
      const orderPayload = {
        items: [
          {
            menuItemId: item._id,
            name: item.name,
            price: item.price,
            quantity: 1,
          },
        ],
      };

      const res = await fetch("https://hotel-backend-rho.vercel.app/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(orderPayload),
      });

      if (!res.ok) throw new Error("Failed to place order");

      const data = await res.json();
      navigate("/menu-order", { state: { orderId: data._id } });
    } catch (err) {
      console.error(err.message);
      alert("Error placing order: " + err.message);
    } finally {
      setPlacingOrder(false);
    }
  };

  const categories = ["All", "Starters", "Main Course", "Desserts", "Beverages"];

  const filteredItems =
    filter === "All" ? menuItems : menuItems.filter(item => item.category === filter);

  if (loading) return <p className="loading">Loading menu...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="menu-page">
      {/* Side Filter */}
      <aside className="side-menu">
        <h2>Categories</h2>
        <ul>
          {categories.map(cat => (
            <li
              key={cat}
              className={filter === cat ? "active" : ""}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </li>
          ))}
        </ul>
      </aside>

      {/* Menu Items */}
      <div className="menu-container">
        <h1>Our Menu</h1>
        <div className="menu-items">
          {filteredItems.length === 0 && <p>No menu items available in this category.</p>}
          {filteredItems.map(item => (
            <div key={item._id} className="menu-card">
              {item.image && (
                <img
                  src={`https://hotel-backend-rho.vercel.app${item.image}`}
                  alt={item.name}
                  className="menu-image"
                />
              )}
              <h3>{item.name}</h3>
              <p className="price">${item.price.toFixed(2)}</p>
              {item.description && <p className="description">{item.description}</p>}
              <button
                className="btn-order"
                onClick={() => handleOrder(item)}
                disabled={placingOrder}
              >
                {placingOrder ? "Placing..." : "Order Now"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Menu;
