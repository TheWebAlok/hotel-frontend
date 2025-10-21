import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./AddRooms.css";

const EditRooms = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    roomNumber: "",
    roomType: "",
    price: "",
    description: "",
  });
  const [imageFile, setImageFile] = useState(null); // for new image
  const [imagePreview, setImagePreview] = useState(""); // show current image

  // Fetch room data
  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const res = await axios.get(`https://hotel-backend-rho.vercel.app/api/rooms/${id}`);
        const room = res.data.room || res.data; // depending on backend
        setFormData({
          roomNumber: room.roomNumber || "",
          roomType: room.roomType || "",
          price: room.price || "",
          description: room.description || "",
        });
        setImagePreview(room.imageUrl || "");
      } catch (err) {
        console.error("Error fetching room:", err);
        toast.error("Failed to load room!");
      }
    };
    fetchRoom();
  }, [id]);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle image change
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImageFile(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  // Update room
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append("roomNumber", formData.roomNumber);
      data.append("roomType", formData.roomType);
      data.append("price", formData.price);
      data.append("description", formData.description);
      if (imageFile) data.append("image", imageFile); // append new image if selected

      await axios.put(`https://hotel-backend-rho.vercel.app/api/rooms/${id}`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("Room updated successfully!");
      setTimeout(() => navigate("/all-rooms"), 1500);
    } catch (err) {
      console.error("Error updating room:", err);
      toast.error("Failed to update room!");
    }
  };

  return (
    <div className="container">
      <h2>Edit Room</h2>
      <form onSubmit={handleSubmit}>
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
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
        />

        {/* Image Preview */}
        {imagePreview && (
          <div style={{ margin: "10px 0" }}>
            <img
              src={imagePreview}
              alt="room"
              width="120"
              style={{ borderRadius: "5px" }}
            />
          </div>
        )}

        <input type="file" name="image" onChange={handleImageChange} />

        <button type="submit">Update Room</button>
      </form>

      <ToastContainer
        position="top-center"
        autoClose={2000}
        hideProgressBar={false}
        pauseOnHover
        theme="colored"
      />
    </div>
  );
};

export default EditRooms;
