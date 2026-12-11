import { useState } from "react";
import { API_BASE_URL } from "../api";
import "./AddItem.css";

function AddItem({ goBack }) {
  const [user] = useState(() => {
    try {
      const savedUser = localStorage.getItem("user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (error) {
      console.error("USER ERROR:", error);
      return null;
    }
  });

  const [formData, setFormData] = useState({
    itemName: "",
    category: "Bike",
    rentPerDay: "",
    securityDeposit: "",
    location: "",
    description: "",
  });

  const [image, setImage] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  if (!user) {
    return (
      <div className="add-item-page">
        <div className="add-item-card">
          <h2>Please login first</h2>
          <button type="button" onClick={goBack}>
            â† Back
          </button>
        </div>
      </div>
    );
  }

  if (user.role !== "renter" && user.role !== "admin") {
    return (
      <div className="add-item-page">
        <div className="add-item-card">
          <h2>âŒ Access Denied</h2>
          <p>Only renters and admins can add items.</p>

          <button type="button" onClick={goBack}>
            â† Back
          </button>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const selectedFile = e.target.files?.[0] || null;
    setImage(selectedFile);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.itemName.trim()) {
      setMessage("Please enter item name.");
      return;
    }

    if (Number(formData.rentPerDay) <= 0) {
      setMessage("Please enter valid rent per day.");
      return;
    }

    if (!formData.location.trim()) {
      setMessage("Please enter location.");
      return;
    }

    if (!formData.description.trim()) {
      setMessage("Please enter description.");
      return;
    }

    if (!user._id) {
      setMessage("User information not found. Please login again.");
      return;
    }

    setLoading(true);
    setMessage("Adding item...");

    try {
      let imageData = "";

      if (image) {
        imageData = await fileToDataUrl(image);
      }

      const response = await fetch(
        `${API_BASE_URL}/api/items/add`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            renterId: user._id,
            itemName: formData.itemName.trim(),
            category: formData.category,
            rentPerDay: Number(formData.rentPerDay),
            securityDeposit: Number(
              formData.securityDeposit || 0
            ),
            location: formData.location.trim(),
            description: formData.description.trim(),
            imageName: image ? image.name : "",
            imageData: imageData,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(
          data.message || "Failed to add item."
        );
        return;
      }

      setMessage("Item added successfully! ðŸŽ‰");

      setFormData({
        itemName: "",
        category: "Bike",
        rentPerDay: "",
        securityDeposit: "",
        location: "",
        description: "",
      });

      setImage(null);

      const imageInput =
        document.getElementById("itemImage");

      if (imageInput) {
        imageInput.value = "";
      }

      setTimeout(() => {
        if (goBack) {
          goBack();
        }
      }, 1000);
    } catch (error) {
      console.error("ADD ITEM ERROR:", error);

      setMessage(
        "Cannot connect to backend. Make sure server.js is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-item-page">
      <div className="add-item-card">

        <button
          type="button"
          onClick={goBack}
          disabled={loading}
        >
          â† Back
        </button>

        <h1>âž• Add Rental Item</h1>

        <p>List your item on KirayaHub</p>

        <form onSubmit={handleSubmit}>

          <label>Item Name</label>

          <input
            type="text"
            name="itemName"
            placeholder="Royal Enfield Bike"
            value={formData.itemName}
            onChange={handleChange}
            required
          />

          <label>Category</label>

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="Bike">Bike</option>
            <option value="Car">Car</option>
            <option value="Camera">Camera</option>
            <option value="Laptop">Laptop</option>
            <option value="Book">Book</option>
            <option value="Furniture">Furniture</option>
            <option value="Other">Other</option>
          </select>

          <label>Rent Per Day â‚¹</label>

          <input
            type="number"
            name="rentPerDay"
            min="1"
            placeholder="500"
            value={formData.rentPerDay}
            onChange={handleChange}
            required
          />

          <label>Security Deposit â‚¹</label>

          <input
            type="number"
            name="securityDeposit"
            min="0"
            placeholder="2000"
            value={formData.securityDeposit}
            onChange={handleChange}
          />

          <label>Location</label>

          <input
            type="text"
            name="location"
            placeholder="Moradabad"
            value={formData.location}
            onChange={handleChange}
            required
          />

          <label>Item Photo</label>

          <input
            id="itemImage"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
          />

          {image && (
            <p className="selected-file">
              âœ“ {image.name}
            </p>
          )}

          <label>Description</label>

          <textarea
            name="description"
            rows="5"
            placeholder="Describe your item..."
            value={formData.description}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            disabled={loading}
          >
            {loading ? "Adding..." : "Add Item"}
          </button>

        </form>

        {message && (
          <div className="item-message">
            {message}
          </div>
        )}

      </div>
    </div>
  );
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      resolve(reader.result);
    };

    reader.onerror = () => {
      reject(new Error("Unable to read image"));
    };

    reader.readAsDataURL(file);
  });
}

export default AddItem;