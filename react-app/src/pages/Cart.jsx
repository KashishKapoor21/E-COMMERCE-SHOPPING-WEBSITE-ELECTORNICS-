
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cartItems,
    cartCount,
    cartTotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart
  } = useCart();

  return (
    <main className="section cart-page">
      <div className="section-top">
        <div>
          <span className="section-label">YOUR SHOPPING BAG</span>
          <h2>Shopping Cart</h2>
          <p>{cartCount} item(s) in your cart</p>
        </div>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h3>Your cart is empty.</h3>
          <p>Explore our products and add something you like.</p>
          <Link to="/products" className="primary-button">
            Shop Products
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p>₹{item.price.toLocaleString("en-IN")}</p>

                  <div className="quantity-controls">
                    <button onClick={() => decreaseQuantity(item.id)}>
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => increaseQuantity(item.id)}>
                      +
                    </button>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>

                <strong>
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </strong>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Order Summary</h3>

            <p>
              Items: <strong>{cartCount}</strong>
            </p>

            <p>
              Total:{" "}
              <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
            </p>

            <Link to="/buynow" className="primary-button">
              Proceed to Checkout
            </Link>

            <button className="remove-btn" onClick={clearCart}>
              Clear Cart
            </button>
          </div>
        </>
      )}
    </main>
  );
}

export default Cart;
