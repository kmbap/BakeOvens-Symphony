import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Hero.css";
import Modal from "../Modal";
import Button from "../Button";
import LoginComponent from "../auth/LoginComponent";
import { useAuth } from "../../contexts/AuthContext";

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const { user, isAuthenticated } = useAuth();

  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to
            <br />
            <span className="hero-cursive">BakeOven's Symphony</span>
          </h1>
          <p className="hero-subtitle">
            Discover the best products at unbeatable price!
          </p>
          <div className="hero-cta">
            {isAuthenticated ? (
              <Link to="/cart" className="cta-btn cta-primary">
                Order Now!
              </Link>
            ) : (
              <Link onClick={openModal} className="cta-btn cta-primary">
                Order Now
              </Link>
            )}
            <Link to="/products" className="cta-btn cta-outline">
              View Products
            </Link>
          </div>
        </div>
      </section>

      {/* Login Modal Popup */}
      <Modal open={isModalOpen} onClose={closeModal}>
        <LoginComponent onSuccess={closeModal} />
      </Modal>
    </div>
  );
}
