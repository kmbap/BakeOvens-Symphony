import React from "react";
import { useNavigate } from "react-router-dom";
import "./FeaturedCollection.css";

const collections = [
  {
    id: 1,
    name: "Tarts",
    category: "Pastries",
    image:
      "https://www.cherryonmysundae.com/wp-content/uploads/2020/10/milk-tea-egg-tarts-09-1.jpg",
    description: "Delicious flaky tarts with sweet fillings",
  },
  {
    id: 2,
    name: "Mini Cakes",
    category: "Cakes",
    image:
      "https://easylunches.com/cdn/shop/files/CuisineInnovationsPetitFourAssortedIcedMiniCakes_96Count_Frozen_copy_copy_-Photoroom.jpg?v=1743460082&width=700",
    description: "Perfect bite-sized cakes for any occasion",
  },
  {
    id: 3,
    name: "Cupcakes",
    category: "Cakes",
    image:
      "https://shopkitchenkettle.com/cdn/shop/products/61_01344323-0263-4ec2-9ab4-c1c00ed25403_1200x.png?v=1753131280",
    description: "Moist cupcakes with creamy frosting",
  },
];

export default function FeaturedCollection() {
  const navigate = useNavigate();

  const handleClick = (category) => {
    navigate(`/products?category=${category}`);
  };

  return (
    <div>
      <h2 className="features-title">featured collection.</h2>
      <hr
        style={{
          border: "none",
          height: "1px",
          backgroundColor: "var(--primary-brown)",
        }}
      />

      <div className="features-grid">
        {collections.map((collection) => (
          <div
            key={collection.id}
            className="feature-card"
            onClick={() => handleClick(collection.category)}
          >
            <img
              className="feature-img"
              src={collection.image}
              alt={collection.name}
            ></img>
            <div className="feature-overlay">
              <span className="feature-overlay-title">{collection.name}</span>
              <span className="feature-overlay-text">{collection.description}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
