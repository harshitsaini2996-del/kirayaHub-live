import { useEffect, useState } from "react";
import "./Dashboard.css";

function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  if (!user) {
    return (
      <div className="loading">
        Please login first...
      </div>
    );
  }

  return (
    <div className="dashboard">

      <header className="navbar">
        <div className="brand">
          🏠 KirayaHub
        </div>

        <div className="profile">
          <span>{user.fullName}</span>

          <button onClick={logout}>
            Logout
          </button>
        </div>
      </header>

      <main className="dashboard-content">

        <section className="welcome">
          <div>
            <h1>
              Welcome, {user.fullName}! 👋
            </h1>

            <p>
              Find and rent what you need.
            </p>
          </div>

          <div className="role">
            {user.role.toUpperCase()}
          </div>
        </section>

        {user.role === "user" && (
          <>
            <h2>User Dashboard</h2>

            <div className="cards">

              <div className="card">
                <div className="icon">🔎</div>
                <h3>Browse Items</h3>
                <p>
                  Find bikes, laptops, cameras,
                  books and more.
                </p>
                <button onClick={() => {
  window.location.href = "/browse";
}}>
  Browse
</button>
              </div>

              <div className="card">
                <div className="icon">📦</div>
                <h3>My Rentals</h3>
                <p>
                  View your current and previous
                  rentals.
                </p>
                <button>View Rentals</button>
              </div>

              <div className="card">
                <div className="icon">⭐</div>
                <h3>My Reviews</h3>
                <p>
                  Manage your ratings and reviews.
                </p>
                <button>Reviews</button>
              </div>

            </div>
          </>
        )}

        {user.role === "renter" && (
          <>
            <h2>Renter Dashboard</h2>

            <div className="cards">

              <div className="card">
                <div className="icon">➕</div>
                <h3>Add Item</h3>
                <p>
                  List an item for other users
                  to rent.
                </p>
                <button onClick={() => {
  window.location.href = "/add-item";
}}>
  Add Item
</button>
              </div>

              <div className="card">
                <div className="icon">📦</div>
                <h3>My Items</h3>
                <p>
                  Manage your rental listings.
                </p>
                <button>My Items</button>
              </div>

              <div className="card">
                <div className="icon">💰</div>
                <h3>Earnings</h3>
                <p>
                  View your rental earnings.
                </p>
                <button>Earnings</button>
              </div>

            </div>
          </>
        )}

        {user.role === "admin" && (
          <>
            <h2>Admin Dashboard</h2>

            <div className="cards">

              <div className="card">
                <div className="icon">👥</div>
                <h3>Users</h3>
                <p>
                  Manage registered users.
                </p>
                <button>Manage Users</button>
              </div>

              <div className="card">
                <div className="icon">📦</div>
                <h3>Items</h3>
                <p>
                  Manage rental listings.
                </p>
                <button>Manage Items</button>
              </div>

              <div className="card">
                <div className="icon">📊</div>
                <h3>Reports</h3>
                <p>
                  View KirayaHub activity.
                </p>
                <button>View Reports</button>
              </div>

            </div>
          </>
        )}

      </main>

    </div>
  );
}

export default Dashboard;