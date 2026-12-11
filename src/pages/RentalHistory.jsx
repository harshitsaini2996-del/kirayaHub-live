import { useEffect, useState } from "react";
import "./RentalHistory.css";

function RentalHistory({ goBack }) {
  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user?._id) {
      setMessage("Please login first.");
      setLoading(false);
      return;
    }

    fetch(`http://localhost:5000/api/rentals/user/${user._id}`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setRentals(data);
        } else {
          setMessage(data.message || "Failed to load rental history.");
        }
      })
      .catch((error) => {
        console.error("RENTAL HISTORY ERROR:", error);
        setMessage("Cannot connect to backend.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [user?._id]);

  if (!user) {
    return (
      <div className="history-page">
        <div className="history-card">
          <h2>Please login first</h2>
          <button onClick={goBack}>← Back</button>
        </div>
      </div>
    );
  }

  return (
    <div className="history-page">
      <div className="history-container">

        <button className="back-btn" onClick={goBack}>
          ← Back
        </button>

        <h1>📦 Rental History</h1>

        <p className="history-subtitle">
          Your rented items
        </p>

        {loading && (
          <div className="history-message">
            Loading rental history...
          </div>
        )}

        {!loading && message && (
          <div className="history-message">
            {message}
          </div>
        )}

        {!loading && !message && rentals.length === 0 && (
          <div className="empty-history">
            <div>📦</div>
            <h2>No Rentals Yet</h2>
            <p>You haven't rented any item yet.</p>
          </div>
        )}

        {!loading && rentals.length > 0 && (
          <div className="rental-grid">

            {rentals.map((rental) => (
              <div className="rental-card" key={rental._id}>

                <div className="rental-header">
                  <span className={`status ${rental.status}`}>
                    {rental.status}
                  </span>

                  <span className="rental-date">
                    {new Date(rental.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <div className="rental-info">

                  <h2>
                    {rental.itemId?.itemName || "Item"}
                  </h2>

                  <p>
                    <strong>Category:</strong>{" "}
                    {rental.itemId?.category || "N/A"}
                  </p>

                  <p>
                    <strong>Location:</strong>{" "}
                    {rental.itemId?.location || "N/A"}
                  </p>

                  <p>
                    <strong>Rental Days:</strong>{" "}
                    {rental.days}
                  </p>

                  <p>
                    <strong>Rent:</strong>{" "}
                    ₹{rental.rentAmount}
                  </p>

                  <p>
                    <strong>Security Deposit:</strong>{" "}
                    ₹{rental.securityDeposit}
                  </p>

                  <div className="total">
                    Total Amount: ₹{rental.totalAmount}
                  </div>

                  <p className="agreement-status">
                    ✓ Agreement Accepted
                  </p>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}

export default RentalHistory;