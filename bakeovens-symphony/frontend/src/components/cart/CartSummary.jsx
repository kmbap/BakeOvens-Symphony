import React, { useState } from "react";
import { useCart } from "../../contexts/CartContext";
import { useNavigate } from "react-router-dom";
import Modal from "../Modal";
import "./CartSummary.css";
import Button from "../Button";
import CheckoutPage from "./CheckoutPage";

export default function CartSummary() {
  const { totalItems, totalPrice, cartItems } = useCart();
  const navigate = useNavigate();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <div className="cart-summary">
        <h2 className="summary-title">Order Summary</h2>

        {/* Summary Details */}
        <div className="summary-details">
          <div className="summary-row">
            <span>Total Items:</span>
            <span>{totalItems}</span>
          </div>

          <div className="summary-row">
            <span>Subtotal:</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span>Shipping:</span>
            <span>Free</span>
          </div>

          <div className="summary-row total">
            <span>Total:</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
        </div>

        {/* Checkout Button */}
        <Button
          className="checkout-btn"
          onClick={openModal}
          disabled={cartItems.length === 0}
        >
          Proceed to Checkout
        </Button>

        {/* Continue Shopping Link */}
        <Button
          className="continue-shopping-btn"
          onClick={() => navigate("/products")}
        >
          Continue Shopping
        </Button>
      </div>

      <Modal open={isModalOpen} onClose={closeModal}>
        <CheckoutPage onSuccess={closeModal} />
      </Modal>
    </>
  );
}
