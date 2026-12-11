import { useState } from "react";
import { API_BASE_URL } from "../api";
import "./Signup.css";

function Signup({ goBack, signupSuccess }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    role: "user"
  });
  const [aadhaarPhoto, setAadhaarPhoto] = useState(null);
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const sendOtp = () => {
    const phone = formData.phone.trim();
    if (!/^[0-9]{10}$/.test(phone)) {
      setMessage("Please enter a valid 10-digit phone number.");
      return;
    }
    const newOtp = String(Math.floor(100000 + Math.random() * 900000));
    setGeneratedOtp(newOtp);
    setOtp("");
    setOtpSent(true);
    setOtpVerified(false);
    setMessage(`Demo OTP: ${newOtp}`);
  };

  const verifyOtp = () => {
    if (otp === generatedOtp && generatedOtp) {
      setOtpVerified(true);
      setMessage("Phone number verified successfully.");
    } else {
      setOtpVerified(false);
      setMessage("Wrong OTP.");
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      setMessage("Please enter a valid 10-digit phone number.");
      return;
    }
    if (formData.password.length < 6) {
      setMessage("Password must be at least 6 characters.");
      return;
    }
    if (!otpVerified) {
      setMessage("Please verify your phone number first.");
      return;
    }
    if (!aadhaarPhoto) {
      setMessage("Please upload Aadhaar photo.");
      return;
    }

    setLoading(true);
    setMessage("Creating account...");

    try {
      const response = await fetch(`${API_BASE_URL}/api/users/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          password: formData.password,
          role: formData.role,
          aadhaarPhotoName: aadhaarPhoto.name
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Signup failed.");
        return;
      }

      setMessage("Account created successfully! ðŸŽ‰");

      setTimeout(() => {
        signupSuccess?.();
      }, 800);
    } catch (error) {
      console.error("SIGNUP ERROR:", error);
      setMessage("Cannot connect to backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-card">
        <button type="button" onClick={goBack}>â† Back</button>
        <div className="logo">ðŸ </div>
        <h1>KirayaHub</h1>
        <p className="subtitle">Rent anything, anytime</p>
        <h2>Create Account</h2>

        <form onSubmit={handleSignup}>
          <label>Full Name</label>
          <input name="fullName" type="text" placeholder="Enter your full name"
            value={formData.fullName} onChange={handleChange} required />

          <label>Email</label>
          <input name="email" type="email" placeholder="Enter your email"
            value={formData.email} onChange={handleChange} required />

          <label>Phone Number</label>
          <div className="phone-row">
            <input name="phone" type="tel" placeholder="10-digit phone number"
              maxLength="10" value={formData.phone} onChange={handleChange} required />
            <button type="button" className="otp-btn" onClick={sendOtp} disabled={loading}>
              Send OTP
            </button>
          </div>

          {otpSent && (
            <div className="otp-section">
              <input type="text" placeholder="Enter OTP" maxLength="6"
                value={otp} onChange={(e) => setOtp(e.target.value)} />
              <button type="button" className="verify-btn" onClick={verifyOtp}>
                Verify
              </button>
            </div>
          )}

          {otpVerified && <p className="verified">âœ“ Phone verified</p>}

          <label>Password</label>
          <input name="password" type="password" placeholder="Create password"
            value={formData.password} onChange={handleChange} required />

          <label>Account Type</label>
          <select name="role" value={formData.role} onChange={handleChange}>
            <option value="user">User - Rent Items</option>
            <option value="renter">Renter - List Items</option>
            <option value="admin">Admin</option>
          </select>

          <label>Aadhaar Photo</label>
          <div className="upload-box">
            <input id="aadhaarPhoto" type="file" accept="image/*"
              onChange={(e) => setAadhaarPhoto(e.target.files[0] || null)} required />
            {aadhaarPhoto && <p>âœ“ {aadhaarPhoto.name}</p>}
          </div>

          <button type="submit" className="signup-btn" disabled={loading}>
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        {message && <div className="message">{message}</div>}

        <p className="login-link">
          Already have an account?{" "}
          <button type="button" onClick={() => signupSuccess?.()}
            style={{ border: "none", background: "none", color: "blue", cursor: "pointer" }}>
            Login
          </button>
        </p>
      </div>
    </div>
  );
}

export default Signup;
