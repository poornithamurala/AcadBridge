import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "./Login.css";

function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setMessage("");
  };

  const handleLogin = async () => {
    if (!form.email || !form.password) {
      setMessage("Please enter your email and password.");
      setMessageType("error");
      return;
    }

    try {
      const response = await api.post("/auth/login", {
        collegeEmail: form.email,
        password: form.password,
      });

      const user = response.data.user;

      // Store authentication
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("role", user.role);

      localStorage.setItem("userName", user.fullName);
      localStorage.setItem("isLoggedIn", "true");

      setMessage("Login Successful!");
      setMessageType("success");

      setTimeout(() => {
        if (user.role === "admin") {
          window.location.href = "/admin-dashboard";
        } else {
          window.location.href = "/dashboard";
        }
      }, 1000);

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Login failed. Please try again."
      );
      setMessageType("error");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <h2>Login</h2>

        {message && (
          <div
            className={
              messageType === "success"
                ? "success-msg"
                : "error-msg"
            }
          >
            {message}
          </div>
        )}

        <input
          type="email"
          name="email"
          placeholder="College Email"
          value={form.email}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />

        <button onClick={handleLogin}>
          Login
        </button>

        <p className="access-request">
          Don't have access?{" "}
          <a href="/request-access">
            Request Access
          </a>
        </p>

      </div>
    </div>
  );
}

export default Login;