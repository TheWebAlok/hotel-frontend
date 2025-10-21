import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./AddRooms.css";

const AddRooms = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    roomNumber: "",
    roomType: "",
    price: "",
    description: "",
  });

  const [image, setImage] = useState(null);

  // Handle text inputs
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle image input
  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation before sending
    if (!formData.roomNumber || !formData.roomType || !formData.price || !formData.description) {
      toast.error("Please fill all fields!", { position: "top-center", autoClose: 2000 });
      return;
    }

    if (!image) {
      toast.error("Please upload an image!", { position: "top-center", autoClose: 2000 });
      return;
    }

    try {
      // Build FormData
      const data = new FormData();
      data.append("roomNumber", formData.roomNumber);
      data.append("roomType", formData.roomType);
      data.append("price", formData.price);
      data.append("description", formData.description);
      data.append("image", image); // field name must match backend upload.single("image")
      
      // Send to backend
      const res = await axios.post("https://hotel-backend-rho.vercel.app/api/rooms", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("Room added:", res.data);
      toast.success("Room added successfully!", {
        position: "top-center",
        autoClose: 2000,
      });

      // Reset form
      setFormData({ roomNumber: "", roomType: "", price: "", description: "" });
      setImage(null);

      // Navigate after 2s
      setTimeout(() => navigate("/all-rooms"), 2200);
    } catch (err) {
      console.error("Error adding room:", err.response?.data || err.message);
      toast.error(
        "Failed to add room: " +
          (err.response?.data?.message || "Unknown error"),
        { position: "top-center", autoClose: 3000 }
      );
    }
  };

  return (
    <div className="container">
      <ToastContainer />
      <h2>Add Room</h2>

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <input
          type="text"
          name="roomNumber"
          placeholder="Room Number"
          value={formData.roomNumber}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="roomType"
          placeholder="Room Type"
          value={formData.roomType}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          required
        />

        <button type="submit">Add Room</button>
      </form>
    </div>
  );
};

export default AddRooms;
