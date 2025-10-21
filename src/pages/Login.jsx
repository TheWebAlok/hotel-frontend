import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import API from "../api";
import { useAuth } from "../AuthContext"; // import AuthContext hook
import "./Login.css";

const Login = () => {
  const { setUser } = useAuth(); // get setUser to update context
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post("/auth/login", { email, password });

      // Save token and user in localStorage
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      // Update AuthContext
      setUser({ isLoggedIn: true, role: data.user.role, ...data.user });

      // Success toast
      toast.success(data.message, {
        position: "top-right",
        autoClose: 2000,
        pauseOnHover: true,
      });

      // Redirect based on role
      setTimeout(() => {
        if (data.user.role === "admin") {
          navigate("/dashboard"); 
        } else {
          navigate("/");
        }
      }, 2000);

    } catch (err) {
      toast.error(err.response?.data?.message || "Server error", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  return (
    <div className="login-container">
      <ToastContainer />
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
        <p className="signup-link">
          Don't have an account? <a href="/signup">Signup</a>
        </p>
      </form>
    </div>
  );
};

export default Login;
