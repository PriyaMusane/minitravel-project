import React, { useState } from "react";
import "./TourCart.css";

function TourCart() {
  // Step 1: Tour places data
  const tours = [
    {
      id: 1,
      name: "Bali, Indonesia",
      price: 1200,
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    },
    {
      id: 2,
      name: "Paris, France",
      price: 1500,
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
    },
    {
      id: 3,
      name: "Santorini, Greece",
      price: 1300,
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    },
    {
      id: 4,
      name: "Kyoto, Japan",
      price: 1100,
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    },
    {
      id: 5,
      name: "Agra",
      price: 66100,
      image: "https://wallpapercave.com/wp/wp2037797.jpg",
    },
    {
      id: 6,
      name: "Jaipur",
      price: 8100,
      image: "https://c4.wallpaperflare.com/wallpaper/754/557/317/palace-of-the-winds-jaipur-rajasthan-india-wallpaper-preview.jpg",
    },
    {
      id: 7,
      name: "Goa",
      price: 99100,
      image: "https://plus.unsplash.com/premium_photo-1697729594707-0fc9e51c8eed?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Z29hJTIwaW5kaWF8ZW58MHx8MHx8fDA%3D",
    },
    {
      id: 8,
      name: "Varanasi",
      price: 8100,
      image:  "https://w0.peakpx.com/wallpaper/455/550/HD-wallpaper-varanasi-uttar-pradesh-india.jpg",
    },
  ];

  // Step 2: useState for cart
  const [cart, setCart] = useState([]);

  // Step 3: Add to Cart function
  const addToCart = (tour) => {
    if (!cart.find((item) => item.id === tour.id)) {
      setCart([...cart, tour]);
    } else {
      alert("This tour is already in your cart!");
    }
  };

  // Step 4: Remove from Cart function
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  return (
    <div className="tour-container">
      <h1>🏖️ Explore Beautiful Destinations</h1>

      {/* Tour Cards */}
      <div className="tours-grid">
        {tours.map((tour) => (
          <div key={tour.id} className="tour-card">
            <img src={tour.image} alt={tour.name} />
            <h3>{tour.name}</h3>
            <p>${tour.price}</p>
            <button onClick={() => addToCart(tour)}>Add to Cart</button>
          </div>
        ))}
      </div>

      {/* Cart Section */}
      <div className="cart-section">
        <h2>🧳 My Cart ({cart.length})</h2>
        {cart.length === 0 ? (
          <p>Your cart is empty. Add some tours!</p>
        ) : (
          <ul>
            {cart.map((item) => (
              <li key={item.id}>
                {item.name} — ${item.price}{" "}
                <button onClick={() => removeFromCart(item.id)}>❌ </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default TourCart;
