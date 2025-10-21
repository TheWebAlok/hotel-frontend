import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./AllRooms.css";

const AllRooms = () => {
  const [rooms, setRooms] = useState([]);

  // Fetch all rooms
  const fetchRooms = async () => {
    try {
      const res = await axios.get("https://hotel-backend-rho.vercel.app/api/rooms");
      console.log("Fetched rooms:", res.data);

      // Handle backend returning either array or { rooms: [...] }
      const roomsArray = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data.rooms)
        ? res.data.rooms
        : [];
        
      setRooms(roomsArray);
    } catch (err) {
      console.error("Error fetching rooms:", err);
      toast.error("Failed to fetch rooms.");
      setRooms([]);
    }
  };
  
  // Delete a room
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this room?")) return;
    
    try {
      await axios.delete(`https://hotel-backend-rho.vercel.app/api/rooms/${id}`);
      setRooms((prevRooms) => prevRooms.filter((room) => room._id !== id));
      toast.success("Room deleted successfully!");
    } catch (err) {
      console.error("Failed to delete room:", err);
      toast.error("Error deleting room!");
    }
  };
  
  useEffect(() => {
    fetchRooms();
  }, []);

  return (
    <div className="container">
      <h2>All Rooms</h2>
      <table>
        <thead>
          <tr>
            <th>Room No</th>
            <th>Type</th>
            <th>Price</th>
            <th>Description</th>
            <th>Image</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {rooms.length > 0 ? (
            rooms.map((room) => (
              <tr key={room._id}>
                <td>{room.roomNumber}</td>
                <td>{room.roomType}</td>
                <td>{room.price}</td>
                <td>{room.description}</td>
                <td>
                  {room.imageUrl ? (
                    <img
                      src={room.imageUrl}
                      alt={`Room ${room.roomNumber}`}
                      width="80"
                      style={{ borderRadius: "5px" }}
                    />
                  ) : (
                    "No Image"
                  )}
                </td>
                <td>
                  <Link to={`/edit/${room._id}`}>
                    <button className="btn btn-outline-info">Edit</button>
                  </Link>
                  <button
                    onClick={() => handleDelete(room._id)}
                    style={{
                      marginLeft: "10px",
                      backgroundColor: "red",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      padding: "5px 10px",
                      cursor: "pointer",
                    }} className="btn btn-outline-danger"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>
                No rooms found
              </td>
            </tr>
          )}
        </tbody>
      </table>
      
      {/* Toast Container */}
      <ToastContainer
        position="top-center"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnHover
        theme="colored"
      />
    </div>
  );
};

export default AllRooms;
