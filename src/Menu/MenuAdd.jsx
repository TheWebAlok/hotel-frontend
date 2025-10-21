import React, { useState } from "react";
import "./MenuAdd.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function MenuAdd() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    } else {
      setImage(null);
      setPreview(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("name", e.target.name.value);
      formData.append("price", e.target.price.value);
      formData.append("description", e.target.description.value || "");
      if (image) formData.append("image", image);

      const res = await fetch("https://hotel-backend-rho.vercel.app/api/menus", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Failed to save menu item");

      const data = await res.json();
      console.log("Saved item:", data);

      // Reset form
      setPreview(null);
      setImage(null);
      e.target.reset();

      // Show toast success
      toast.success("Menu item added successfully!");
    } catch (err) {
      console.error(err.message);
      setError(err.message);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="menu-add-container">
      <h1>Menu Add</h1>
      <form className="menu-add-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Item Name:</label>
          <input type="text" name="name" placeholder="Enter item name" required />
        </div>

        <div className="form-group">
          <label>Price:</label>
          <input type="number" name="price" placeholder="Enter price" required />
        </div>

        <div className="form-group">
          <label>Description:</label>
          <textarea name="description" placeholder="Enter description"></textarea>
        </div>

        <div className="form-group">
          <label>Upload Image:</label>
          <input type="file" accept="image/*" onChange={handleImageChange} />
          {preview && <img src={preview} alt="Preview" className="image-preview" />}
        </div>

        <button type="submit" className="btn-submit" disabled={loading}>
          {loading ? "Adding..." : "Add Item"}
        </button>

        {error && <p className="error-message">{error}</p>}
      </form>

      {/* Toast container */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />
    </div>
  );
}

export default MenuAdd;
