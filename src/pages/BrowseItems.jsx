import { useEffect, useState } from "react";
import { API_BASE_URL } from "../api";
import "./BrowseItems.css";

function BrowseItems({ goBack }) {
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [days, setDays] = useState(1);
  const [accepted, setAccepted] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  const user = (() => {
    try {
      const saved = localStorage.getItem("user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  })();

  const loadItems = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/items`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Failed to load items");
      setItems(data);
    } catch (error) {
      console.error("LOAD ITEMS ERROR:", error);
      setMessage("Unable to load items. Check backend.");
    }
  };

  useEffect(() => { loadItems(); }, []);

  const handleRent = (item) => {
    if (!user) {
      setMessage("Please login first to rent an item.");
      return;
    }
    if (!item.available) return;
    setSelectedItem(item);
    setDays(1);
    setAccepted(false);
    setMessage("");
  };

  const confirmRent = async () => {
    if (!accepted) return setMessage("Please accept the agreement.");
    if (!Number.isInteger(Number(days)) || Number(days) < 1)
      return setMessage("Please select valid rental days.");
    if (!user?._id) return setMessage("Please login first.");
    if (!selectedItem?._id) return setMessage("Item not found.");

    setLoading(true);
    setMessage("");

    try {
      const rentAmount = Number(selectedItem.rentPerDay) * Number(days);
      const securityDeposit = Number(selectedItem.securityDeposit) || 0;

      const response = await fetch(`${API_BASE_URL}/api/rentals/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user._id,
          itemId: selectedItem._id,
          days: Number(days),
          rentAmount,
          securityDeposit,
          totalAmount: rentAmount + securityDeposit,
          agreementAccepted: true
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Unable to rent this item.");
        return;
      }

      setMessage("Item rented successfully! ðŸŽ‰");
      setItems(prev => prev.map(item =>
        item._id === selectedItem._id ? { ...item, available: false } : item
      ));

      setTimeout(() => {
        setSelectedItem(null);
        setAccepted(false);
        setDays(1);
        setMessage("");
      }, 1200);
    } catch (error) {
      console.error("RENT ERROR:", error);
      setMessage("Cannot connect to backend.");
    } finally {
      setLoading(false);
    }
  };

  const filteredItems = items.filter(item => {
    const q = search.toLowerCase().trim();
    return !q ||
      item.itemName?.toLowerCase().includes(q) ||
      item.category?.toLowerCase().includes(q) ||
      item.location?.toLowerCase().includes(q);
  });

  return (
    <div className="browse-container">
      <button onClick={goBack} style={{ marginBottom: 20, padding: "10px 18px" }}>
        â† Back
      </button>

      <h1>Browse Items</h1>

      <input
        style={{
          display: "block", width: "100%", maxWidth: 650,
          margin: "0 auto 30px", padding: 14,
          border: "1px solid #ccc", borderRadius: 10, boxSizing: "border-box"
        }}
        placeholder="ðŸ” Search by item, category or location..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {items.length === 0 ? (
        <p className="empty">No items available.</p>
      ) : filteredItems.length === 0 ? (
        <p className="empty">No matching items found.</p>
      ) : (
        <div className="items-grid">
          {filteredItems.map(item => (
            <div className="item-card" key={item._id}>
              <div className="item-image">
                {item.imageData ? (
                  <img src={item.imageData} alt={item.itemName} />
                ) : (
                  <span>ðŸ“¦ No Image</span>
                )}
              </div>

              <div className="item-details">
                <span className="category">{item.category}</span>
                <h2>{item.itemName}</h2>
                <p className="location">ðŸ“ {item.location}</p>
                <p className="description">{item.description}</p>
                <div className="price">â‚¹{item.rentPerDay}<span> / day</span></div>
                <p className="deposit">Security Deposit: â‚¹{item.securityDeposit || 0}</p>

                {!item.available ? (
                  <button className="rented-btn" disabled>Already Rented</button>
                ) : (
                  <button className="rent-btn" onClick={() => handleRent(item)}>
                    Rent Now
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {message && !selectedItem && <p className="rent-message">{message}</p>}

      {selectedItem && (
        <div className="modal-overlay">
          <div className="rent-modal">
            <button className="close-btn" onClick={() => !loading && setSelectedItem(null)}>Ã—</button>
            <h2>Rent Item</h2>

            <div className="rent-info">
              <p><strong>User:</strong> {user?.fullName || user?.email || "User"}</p>
              <p><strong>Item:</strong> {selectedItem.itemName}</p>
              <p><strong>Rent Per Day:</strong> â‚¹{selectedItem.rentPerDay}</p>
              <p><strong>Security Deposit:</strong> â‚¹{selectedItem.securityDeposit || 0}</p>
            </div>

            <label htmlFor="days">Number of Days</label>
            <input
              id="days"
              type="number"
              min="1"
              step="1"
              value={days}
              disabled={loading}
              onChange={(e) => setDays(Math.max(1, Number(e.target.value) || 1))}
            />

            <div className="total-box">
              <h3>Total Rent: â‚¹{Number(selectedItem.rentPerDay) * Number(days)}</h3>
              <p>Security Deposit: â‚¹{Number(selectedItem.securityDeposit) || 0}</p>
              <h3>
                Total Amount: â‚¹{
                  Number(selectedItem.rentPerDay) * Number(days) +
                  (Number(selectedItem.securityDeposit) || 0)
                }
              </h3>
            </div>

            <div className="agreement">
              <input id="agreement" type="checkbox"
                checked={accepted} disabled={loading}
                onChange={(e) => setAccepted(e.target.checked)} />
              <label htmlFor="agreement">
                I agree that I am responsible for any damage or loss of the rented item.
              </label>
            </div>

            {message && <p className="rent-message">{message}</p>}

            <button className="confirm-btn" onClick={confirmRent} disabled={loading}>
              {loading ? "Processing..." : "Confirm Rent"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default BrowseItems;
