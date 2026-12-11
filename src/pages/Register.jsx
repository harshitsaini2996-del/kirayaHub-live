import { useState } from "react";
import { API_BASE_URL } from "../api";
import "./Register.css";

function Register({ goBack, registerSuccess }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "user"
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("Creating account...");

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/users/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Registration failed");
        setLoading(false);
        return;
      }

      setMessage("Account created successfully! ðŸŽ‰");

      setTimeout(() => {
        registerSuccess("login");
      }, 700);

    } catch (error) {
      console.error("REGISTER ERROR:", error);
      setMessage("Cannot connect to backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">

        <button
          type="button"
          onClick={goBack}
        >
          â† Back
        </button>

        <h1>ðŸ  KirayaHub</h1>
        <h2>Create Account</h2>

        <form onSubmit={handleRegister}>

          <label>Full Name</label>

          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />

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
            placeholder="Create password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <label>Role</label>

          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
          >
            <option value="user">User</option>
            <option value="renter">Renter</option>
          </select>

          <button
            type="submit"
            disabled={loading}
            className="register-btn"
          >
            {loading ? "Creating..." : "Create Account"}
          </button>

        </form>

        {message && (
          <p className="register-message">
            {message}
          </p>
        )}

        <p>
          Already have an account?{" "}

          <button
            type="button"
            onClick={() => registerSuccess("login")}
            style={{
              border: "none",
              background: "none",
              color: "blue",
              cursor: "pointer"
            }}
          >
            Login
          </button>
        </p>

      </div>
    </div>
  );
}

export default Register;