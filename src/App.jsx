import { useState } from "react";
import BrowseItems from "./pages/BrowseItems";
import Login from "./pages/Login";
import AddItem from "./pages/AddItem";
import Signup from "./pages/Signup";
import RentalHistory from "./pages/RentalHistory";

function App() {
  const [page, setPage] = useState("home");

  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("user");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (error) {
      localStorage.removeItem("user");
      return null;
    }
  });

  const goHome = () => {
    setPage("home");
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    setUser(null);
    setPage("home");
  };

  const isRenter = user?.role === "renter";
  const isAdmin = user?.role === "admin";

  /* SIGNUP */
  if (page === "signup") {
    return (
      <Signup
        goBack={goHome}
        signupSuccess={() => setPage("login")}
      />
    );
  }

  /* LOGIN */
  if (page === "login") {
    return (
      <Login
        goBack={goHome}
        goRegister={() => setPage("signup")}
        loginSuccess={(loggedInUser) => {
          localStorage.setItem(
            "user",
            JSON.stringify(loggedInUser)
          );

          setUser(loggedInUser);
          setPage("home");
        }}
      />
    );
  }

  /* BROWSE */
  if (page === "browse") {
    return (
      <BrowseItems
        goBack={goHome}
      />
    );
  }

  /* ADD ITEM */
  if (page === "add") {
    return (
      <AddItem
        goBack={goHome}
      />
    );
  }

  /* RENTAL HISTORY */
  if (page === "history") {
    return (
      <RentalHistory
        goBack={goHome}
      />
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f5f5",
        padding: "30px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "auto",
        }}
      >

        {/* NAVBAR */}
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "20px",
            flexWrap: "wrap",
            background: "white",
            padding: "20px 30px",
            borderRadius: "15px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
          }}
        >

          <h1 style={{ margin: 0 }}>
            🏠 KirayaHub
          </h1>

          <div
            style={{
              display: "flex",
              gap: "10px",
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >

            {/* BROWSE */}
            <button
              onClick={() => setPage("browse")}
              style={btn("#4f46e5")}
            >
              🔍 Browse
            </button>

            {user ? (
              <>

                {/* RENTAL HISTORY */}
                <button
                  onClick={() => setPage("history")}
                  style={btn("#f59e0b")}
                >
                  📦 Rental History
                </button>

                {/* ADD ITEM */}
                {(isRenter || isAdmin) && (
                  <button
                    onClick={() => setPage("add")}
                    style={btn("green")}
                  >
                    ➕ Add Item
                  </button>
                )}

                {/* USER */}
                <span
                  style={{
                    fontWeight: "bold",
                    padding: "8px",
                  }}
                >
                  👤{" "}
                  {user.fullName ||
                    user.name ||
                    user.email ||
                    "User"}
                </span>

                {/* LOGOUT */}
                <button
                  onClick={handleLogout}
                  style={btn("red")}
                >
                  Logout
                </button>

              </>
            ) : (
              <>

                {/* LOGIN */}
                <button
                  onClick={() => setPage("login")}
                  style={btn("green")}
                >
                  Login
                </button>

                {/* SIGNUP */}
                <button
                  onClick={() => setPage("signup")}
                  style={btn("#4f46e5")}
                >
                  Create Account
                </button>

              </>
            )}

          </div>
        </header>

        {/* HOME */}
        <main
          style={{
            textAlign: "center",
            padding: "80px 20px",
          }}
        >

          <h1
            style={{
              fontSize: "45px",
              marginBottom: "10px",
            }}
          >
            Rent Anything, Anytime 🚀
          </h1>

          <p
            style={{
              fontSize: "20px",
              color: "#555",
            }}
          >
            Find and rent items easily with KirayaHub
          </p>

          {user && (
            <>
              <h3>
                Welcome,{" "}
                {user.fullName ||
                  user.name ||
                  user.email ||
                  "User"}{" "}
                👋
              </h3>

              <p>
                Your Role: <b>{user.role}</b>
              </p>
            </>
          )}

          {/* BROWSE BUTTON */}
          <button
            onClick={() => setPage("browse")}
            style={{
              marginTop: "25px",
              padding: "15px 35px",
              background: "#4f46e5",
              color: "white",
              border: "none",
              borderRadius: "10px",
              fontSize: "18px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            🔍 Browse Available Items
          </button>

          {/* ADD ITEM BUTTON */}
          {(isRenter || isAdmin) && (
            <button
              onClick={() => setPage("add")}
              style={{
                marginTop: "25px",
                marginLeft: "15px",
                padding: "15px 35px",
                background: "green",
                color: "white",
                border: "none",
                borderRadius: "10px",
                fontSize: "18px",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              ➕ List Your Item
            </button>
          )}

          {/* RENTAL HISTORY BUTTON */}
          {user && (
            <div>
              <button
                onClick={() => setPage("history")}
                style={{
                  marginTop: "20px",
                  padding: "13px 30px",
                  background: "#f59e0b",
                  color: "white",
                  border: "none",
                  borderRadius: "10px",
                  fontSize: "16px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                📦 View Rental History
              </button>
            </div>
          )}

        </main>

      </div>
    </div>
  );
}

function btn(background) {
  return {
    padding: "12px 20px",
    background: background,
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  };
}

export default App;