import "react";
import "./Home.css";

const categories = [
  { name: "Bikes", icon: "🏍️" },
  { name: "Laptops", icon: "💻" },
  { name: "Cameras", icon: "📷" },
  { name: "Books", icon: "📚" },
  { name: "Furniture", icon: "🛋️" },
  { name: "Gaming", icon: "🎮" },
];

const products = [
  {
    id: 1,
    title: "Dell Inspiron Laptop",
    price: "₹350/day",
    location: "Moradabad",
    image: "https://picsum.photos/300/200?random=1",
  },
  {
    id: 2,
    title: "Canon DSLR Camera",
    price: "₹500/day",
    location: "Delhi",
    image: "https://picsum.photos/300/200?random=2",
  },
  {
    id: 3,
    title: "Royal Enfield",
    price: "₹800/day",
    location: "Noida",
    image: "https://picsum.photos/300/200?random=3",
  },
];

export default function Home() {
  return (
    <div className="home">

      {/* Navbar */}
      <nav className="navbar">
        <h2>KirayaHub</h2>

        <input
          type="text"
          placeholder="Search anything..."
          className="search"
        />

        <div className="nav-links">
          <button>Login</button>
          <button className="signup">Sign Up</button>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <h1>Rent Anything, Anytime.</h1>
        <p>Find bikes, laptops, cameras, books and much more near you.</p>

        <button className="explore">Explore Now</button>
      </section>

      {/* Categories */}
      <section className="categories">
        <h2>Categories</h2>

        <div className="category-grid">
          {categories.map((item, index) => (
            <div key={index} className="category-card">
              <h1>{item.icon}</h1>
              <p>{item.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="products">

        <h2>Popular Rentals</h2>

        <div className="product-grid">

          {products.map((item) => (

            <div className="card" key={item.id}>

              <img src={item.image} alt={item.title} />

              <div className="card-body">

                <h3>{item.title}</h3>

                <p>{item.location}</p>

                <h2>{item.price}</h2>

                <button>Rent Now</button>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* Footer */}

      <footer>

        © 2026 KirayaHub | Rent Smart

      </footer>

    </div>
  );
}