import { useState } from "react";
import { API_BASE_URL } from "../api";
import "./Login.css";

function Login({ goBack, loginSuccess, goRegister }) {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("Logging in...");

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/users/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("token", data.token);

        localStorage.setItem(
          "user",
          JSON.stringify(data.user)
        );

        setMessage("Login successful! ðŸŽ‰");

        console.log("Logged in user:", data.user);

        setTimeout(() => {
          loginSuccess(data.user);
        }, 500);

      } else {
        setMessage(data.message || "Login failed");
      }

    } catch (error) {
      console.error("LOGIN ERROR:", error);

      setMessage(
        "Cannot connect to backend. Make sure server.js is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <button
          type="button"
          onClick={goBack}
        >
          â† Back
        </button>

        <div className="login-logo">
          ðŸ 
        </div>

        <h1>KirayaHub</h1>

        <p className="login-subtitle">
          Welcome back!
        </p>

        <h2>Login</h2>

        <form onSubmit={handleLogin}>

          <label>Email</label>

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>

          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            className="login-btn"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        {message && (
          <div className="login-message">
            {message}
          </div>
        )}

        <p className="signup-link">
          Don't have an account?{" "}

          <button
            type="button"
            onClick={goRegister}
            style={{
              border: "none",
              background: "none",
              color: "blue",
              cursor: "pointer",
              fontSize: "inherit"
            }}
          >
            Create Account
          </button>
        </p>

      </div>
    </div>
  );
}

export default Login;