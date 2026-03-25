import { useCart } from "../../contexts/CartContext";
import Button from "../Button";
import "./CartItem.css";

export default function CartItem({ item }) {
  const { _id, name, price, image, quantity } = item;

  const { updateQuantity, removeFromCart } = useCart();

  const subtotal = price * quantity;

  const handleDecrease = () => {
    if (quantity > 1) {
      updateQuantity(_id, quantity - 1);
    } else {
      removeFromCart(_id);
    }
  };

  const handleIncrease = () => {
    updateQuantity(_id, quantity + 1);
  };

  const handleRemove = () => {
    removeFromCart(_id);
  };

  return (
    <div className="cart-item">
      {/* Product Image */}
      <div className="cart-item-image">
        {image ? (
          <img src={image} alt={name} />
        ) : (
          <div className="no-image">No Image</div>
        )}
      </div>

      {/* Product Details */}
      <div className="cart-item-details">
        <h3 className="cart-item-name">{name}</h3>
        <p className="cart-item-price">${price.toFixed(2)}</p>
      </div>

      {/* Quantity Controls */}
      <div className="cart-item-quantity">
        <Button
          className="qty-btn"
          onClick={handleDecrease}
          aria-label="Decrease quantity"
        >
          -
        </Button>
        <span className="qty-value">{quantity}</span>
        <Button
          className="qty-btn"
          onClick={handleIncrease}
          aria-label="Increase quantity"
        >
          +
        </Button>
      </div>

      {/* Subtotal */}
      <div className="cart-item-subtotal">
        <span className="subtotal-label">Subtotal:</span>
        <span className="subtotal-value">${subtotal.toFixed(2)}</span>
      </div>

      {/* Remove Button */}
      <Button
        className="cart-item-remove"
        onClick={handleRemove}
        aria-label="Remove item"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960">
          <path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z" />
        </svg>
      </Button>
    </div>
  );
}
