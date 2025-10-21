
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./MenuEdit.css";

function MenuEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [menu, setMenu] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
  });
  const [file, setFile] = useState(null);

 useEffect(() => {
  const fetchMenuItem = async () => {
    try {
      const res = await fetch(`https://hotel-backend-rho.vercel.app/api/menus/${id}`);
      if (!res.ok) throw new Error("Failed to fetch item");
      const data = await res.json();
      setMenu(data);
    } catch (err) {
      alert(err.message);
    }
  };

  fetchMenuItem();
}, [id]);


  const handleChange = (e) => {
    setMenu({ ...menu, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", menu.name);
      formData.append("price", menu.price);
      formData.append("description", menu.description);
      if (file) formData.append("image", file);

      const res = await fetch(`https://hotel-backend-rho.vercel.app/api/menus/${id}`, {
        method: "PUT",
        body: formData,
      });

      if (!res.ok) throw new Error("Failed to update item");
      alert("Menu updated successfully!");
      navigate("/menu-show");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="menu-edit-container">
      <h1>Edit Menu Item (ID: {id})</h1>
      <form onSubmit={handleSubmit} className="menu-edit-form">
        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={menu.name}
          onChange={handleChange}
          required
        />

        <label>Price:</label>
        <input
          type="number"
          name="price"
          value={menu.price}
          onChange={handleChange}
          required
        />

        <label>Description:</label>
        <textarea
          name="description"
          value={menu.description}
          onChange={handleChange}
          rows="4"
        />

        <label>Image:</label>
        {menu.image && (
          <img
            src={`https://hotel-backend-rho.vercel.app${menu.image}`}
            alt="Current"
            className="edit-preview"
          />
        )}
        <input type="file" onChange={handleFileChange} />

        <button type="submit" className="update-btn">
          Update Menu
        </button>
      </form>
    </div>
  );
}

export default MenuEdit;
