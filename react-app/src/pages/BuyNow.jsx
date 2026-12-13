
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function BuyNow() {
  const { cartItems, cartTotal, clearCart } = useCart();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const handleOrder = (event) => {
    event.preventDefault();

    if (cartItems.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    const order = {
      customer: name,
      phone,
      address,
      items: cartItems,
      total: cartTotal,
      date: new Date().toLocaleString()
    };

    const previousOrders = JSON.parse(
      localStorage.getItem("electromart-orders") || "[]"
    );

    localStorage.setItem(
      "electromart-orders",
      JSON.stringify([...previousOrders, order])
    );

    clearCart();
    alert("Demo order placed successfully!");
  };

  if (cartItems.length === 0) {
    return (
      <main className="section">
        <h2>No items to checkout.</h2>
        <Link to="/products" className="primary-button">
          Browse Products
        </Link>
      </main>
    );
  }

  return (
    <main className="section checkout-page">
      <span className="section-label">CHECKOUT</span>
      <h2>Delivery Details</h2>

      <div className="checkout-layout">
        <form className="auth-card" onSubmit={handleOrder}>
          <label>Full Name</label>
          <input
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter your full name"
          />

          <label>Phone Number</label>
          <input
            type="tel"
            required
            pattern="[0-9]{10}"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="10-digit phone number"
          />

          <label>Delivery Address</label>
          <textarea
            required
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            placeholder="Enter your complete address"
          />

          <button type="submit" className="primary-button">
            Place Demo Order
          </button>
        </form>

        <div className="cart-summary">
          <h3>Order Summary</h3>

          {cartItems.map((item) => (
            <p key={item.id}>
              {item.name} × {item.quantity}
            </p>
          ))}

          <h3>Total: ₹{cartTotal.toLocaleString("en-IN")}</h3>
        </div>
      </div>
    </main>
  );
}

export default BuyNow;
