import React from "react";
import { useNavigate } from "react-router-dom";
import "./Error.css";

function Error({ message }) {
  const navigate = useNavigate();

  return (
    <div className="error-container">
      <h1>Error</h1>
      <p>{message || "Page not found"}</p>
      <button onClick={() => navigate("/")}>Go Back Home</button>
    </div>
  );
}

export default Error;
