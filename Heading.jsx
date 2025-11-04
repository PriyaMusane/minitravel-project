import React, { useState } from "react";
import "./TourHeadline.css";

function Heading() {
  const headlines = [
    "🌴 Explore The World With Us",
    "🏔️ Find Your Perfect Adventure",
    "🏖️ Discover Hidden Beaches",
    "🚙 Travel. Explore. Live.",
  ];

  const [index, setIndex] = useState(0);

  // Function to change headline
  const nextHeadline = () => {
    setIndex((prevIndex) => (prevIndex + 1) % headlines.length);
  };

  return (
    <div className="headline-container">
      <div className="headline-content">
        <h1>{headlines[index]}</h1>
        <p>
          Let’s make your dream trip come true! Choose your destination and start exploring today.
        </p>

        <button onClick={nextHeadline} className="explore-btn">
          Next Adventure →
        </button>
      </div>
    </div>
  );
}

export default Heading;
