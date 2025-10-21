import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./AddEvent.css";

const AddEvent = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    date: "",
    location: "",
    description: "",
  });
  const [image, setImage] = useState(null); // separate image state

  // Handle text inputs
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle image input
  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.title || !formData.date || !formData.location || !formData.description) {
      toast.error("Please fill all fields!", { position: "top-center", autoClose: 2000 });
      return;
    }

    if (!image) {
      toast.error("Please upload an image!", { position: "top-center", autoClose: 2000 });
      return;
    }

    try {
      const data = new FormData();
      data.append("title", formData.title);
      data.append("date", formData.date);
      data.append("location", formData.location);
      data.append("description", formData.description);
      data.append("image", image); // must match backend multer field name

      const res = await axios.post("https://hotel-backend-rho.vercel.app/api/events", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("Event added:", res.data);
      toast.success("Event added successfully!", { position: "top-center", autoClose: 2000 });

      // Reset form
      setFormData({ title: "", date: "", location: "", description: "" });
      setImage(null);

      setTimeout(() => navigate("/event"), 2200);
    } catch (err) {
      console.error("Error adding event:", err.response?.data || err.message);
      toast.error("Failed to add event: " + (err.response?.data?.message || "Unknown error"), {
        position: "top-center",
        autoClose: 3000,
      });
    }
  };

  return (
    <div className="container">
      <ToastContainer />
      <h2>Add Event</h2>

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <input
          type="text"
          name="title"
          placeholder="Event Title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="location"
          placeholder="Location"
          value={formData.location}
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

        <button type="submit">Add Event</button>
      </form>
    </div>
  );
};

export default AddEvent;
