import React, { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../Button";
import Modal from "../Modal";
import LoginComponent from "../auth/LoginComponent";
import { useAuth } from "../../contexts/AuthContext";
import { useCart } from "../../contexts/CartContext";
import logo from "../../assets/brand.png";
import "./Header.css";

export default function Header() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const { user, isAuthenticated, isAdmin, logout } = useAuth();

  const { totalItems } = useCart();

  const handleLogout = () => {
    logout();
  };

  return (
    <>
      <header className="landing-header">
        <div className="header-container">
          {isAuthenticated ? (
            <div className="leading-section">
              <div className="logo">
                <img src={logo} alt="BakeOven's" />
              </div>
              <span className="user-name">Hi, {user.username}!</span>
            </div>
          ) : (
            <div className="logo">
              <img src={logo} alt="BakeOven's" />
            </div>
          )}
          <nav className="navigation">
            <Link to="/">Home</Link>
            <Link to="/products">{isAdmin ? "Inventory" : "Products"}</Link>
          </nav>
          {isAuthenticated ? (
            <div className="trailing-section">
              <div className="ordering-section">
                {isAdmin ? (
                  <></>
                ) : (
                  <Link to="/cart" className="cart">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 -960 960 960"
                    >
                      <path d="M80-200v-80h800v80H80Zm40-120v-40q0-128 78.5-226T400-710v-10q0-33 23.5-56.5T480-800q33 0 56.5 23.5T560-720v10q124 26 202 124t78 226v40H120Zm82-80h556q-14-104-93-172t-185-68q-106 0-184.5 68T202-400Zm278 0Z" />
                    </svg>
                    {totalItems > 0 && (
                      <span className="cart-badge">{totalItems}</span>
                    )}
                  </Link>
                )}
                <Link to="/order" className="orders">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 -960 960 960"
                  >
                    <path d="M240-80q-50 0-85-35t-35-85v-120h120v-560l60 60 60-60 60 60 60-60 60 60 60-60 60 60 60-60 60 60 60-60v680q0 50-35 85t-85 35H240Zm480-80q17 0 28.5-11.5T760-200v-560H320v440h360v120q0 17 11.5 28.5T720-160ZM360-600v-80h240v80H360Zm0 120v-80h240v80H360Zm320-120q-17 0-28.5-11.5T640-640q0-17 11.5-28.5T680-680q17 0 28.5 11.5T720-640q0 17-11.5 28.5T680-600Zm0 120q-17 0-28.5-11.5T640-520q0-17 11.5-28.5T680-560q17 0 28.5 11.5T720-520q0 17-11.5 28.5T680-480ZM240-160h360v-80H200v40q0 17 11.5 28.5T240-160Zm-40 0v-80 80Z" />
                  </svg>
                </Link>
              </div>
              <div className="auth-section">
                <Button type="button" onClick={handleLogout}>
                  Logout
                </Button>
              </div>
            </div>
          ) : (
            <div className="auth-section">
              <Button type="button" onClick={openModal}>
                Login
              </Button>
            </div>
          )}
        </div>
      </header>

      {/* Login Modal Popup */}
      <Modal open={isModalOpen} onClose={closeModal}>
        <LoginComponent onSuccess={closeModal} />
      </Modal>
    </>
  );
}
