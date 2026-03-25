import { useCart } from "../../contexts/CartContext";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";
import "./CartDetails.css";
import { Link } from "react-router-dom";

export default function CartDetails() {
  const { cartItems } = useCart();

  return (
    <>
      <div className="cart-page">
        <h2 className="cart-page-title">Shopping Cart</h2>

        {cartItems.length === 0 ? (
          <div className="cart-empty">
            <p>Your cart is empty!</p>
            <Link to="/products" className="continue-shopping-link">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="cart-content">
            <div className="cart-items">
              <h2 className="items-title">
                {cartItems.length} {cartItems.length === 1 ? "Item" : "Items"}
              </h2>
              {cartItems.map((item) => (
                <CartItem key={item._id} item={item} />
              ))}
            </div>

            <div className="cart-sidebar">
              <CartSummary />
            </div>
          </div>
        )}
      </div>
    </>
  );
}
