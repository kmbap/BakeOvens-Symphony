import { useState } from "react";
import { useCart } from "../../contexts/CartContext";
import { useNavigate } from "react-router-dom";
import { orderService } from "../../services/orderService";
import { authService } from "../../services/authService";
import "./CheckoutPage.css";
import Button from "../Button";
import Card from "../Card";

export default function CheckoutPage({ }) {
  const { cartItems, totalPrice, totalItems, clearCart } = useCart();

  const navigate = useNavigate();

  const user = authService.getCurrentUser();

  const [orderData, setOrderData] = useState({
    customerName: user?.username || "",
    customerEmail: user?.email || "",
    paymentMethod: "Cash on Delivery",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setOrderData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (!orderData.customerName || !orderData.customerEmail) {
      setError("Please fill in all required fields!");
      return;
    }

    if (cartItems.length === 0) {
      setError("Your cart is empty!");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      setError("Please log in to place an order!");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const orderPayload = {
        items: cartItems.map((item) => ({
          productId: item._id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
        })),
        totalAmount: totalPrice,
        paymentMethod: orderData.paymentMethod,
        customerName: orderData.customerName,
        customerEmail: orderData.customerEmail,
      };

      await orderService.create(orderPayload, token);

      clearCart();

      alert("Order placed successfully! Thank you for your purchase.");
      navigate("/products");
    } catch (err) {
      setError(err.message || "Failed to place order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card title="Order Information" className="checkout-card">
      <form onSubmit={handlePlaceOrder} className="checkout-form">
        <div className="input-form">
          <div className="form-group">
            <label htmlFor="customerName">Full Name</label>
            <input
              type="text"
              id="customerName"
              name="customerName"
              value={orderData.customerName}
              onChange={handleChange}
              placeholder="Enter your full name"
              disabled
            />
          </div>

          <div className="form-group">
            <label htmlFor="customerEmail">Email Address</label>
            <input
              type="email"
              id="customerEmail"
              name="customerEmail"
              value={orderData.customerEmail}
              onChange={handleChange}
              placeholder="Enter your email"
              disabled
            />
          </div>

          <div className="form-group">
            <label htmlFor="paymentMethod">Payment Method</label>
            <select
              className="payment-method"
              id="paymentMethod"
              name="paymentMethod"
              value={orderData.paymentMethod}
              onChange={handleChange}
              style={{
                width: "100%",
              }}
            >
              <option value="Cash on Delivery">Cash on Delivery</option>
              <option value="Card">Card</option>
              <option value="Online">Online</option>
            </select>
          </div>
        </div>

        {/* Order Summary */}
        <div>
          <div className="order-summary">
            <h2 className="summary-title">Order Summary</h2>

            <div className="summary-items">
              {cartItems.map((item) => (
                <div key={item._id} className="summary-item">
                  <span className="item-name">
                    {item.name} x {item.quantity}
                  </span>
                  <span className="item-price">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="summary-totals">
              <div className="summary-row">
                <span>Items ({totalItems}):</span>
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
          </div>

          {/* Place Order Button */}
          <Button type="submit" className="place-order-btn" disabled={loading}>
            {loading
              ? "Processing..."
              : `Place Order - $${totalPrice.toFixed(2)}`}
          </Button>
        </div>
      </form>
    </Card>
  );
}
