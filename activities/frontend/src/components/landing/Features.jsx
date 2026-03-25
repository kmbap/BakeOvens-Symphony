import React from "react";
import FeaturedProducts from "../product/FeaturedProducts";
import "./Features.css";
import FeaturedCollection from "../product/FeaturedCollection";

export default function Feature() {
  return (
    <div>
      <main className="features-section">
        <div className="features-inner">
          <div className="features-collection">
            <FeaturedCollection />
          </div>
          <div className="features-products">
            <FeaturedProducts />
          </div>
        </div>
      </main>
    </div>
  );
}
