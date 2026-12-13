
import { useState } from "react";
import { useCart } from "../context/CartContext";
import "../styles/product-modal.css";

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [showModal, setShowModal] = useState(false);

  // Image path is already fixed in products.js
  const imageUrl = product.image;

  return (
    <>
      <div
        className="product-card"
        onClick={() => setShowModal(true)}
      >
        <img
          src={imageUrl}
          alt={product.name}
          onError={() => {
            console.error("Image not found:", imageUrl);
          }}
        />

        <h3>{product.name}</h3>

        <p>
          ₹{product.price?.toLocaleString("en-IN")}
        </p>

        <button
          onClick={(e) => {
            e.stopPropagation();
            addToCart(product);
            alert("Added to cart!");
          }}
        >
          Add to Cart
        </button>
      </div>

      {showModal && (
        <div
          className="react-product-modal"
          onClick={() => setShowModal(false)}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setShowModal(false)}
            >
              ×
            </button>

            <div className="modal-image">
              <img
                src={imageUrl}
                alt={product.name}
              />
            </div>

            <div className="modal-details">
              <h2>{product.name}</h2>

              <p>{product.category}</p>

              <p>{product.description}</p>

              <h2>
                ₹{product.price?.toLocaleString("en-IN")}
              </h2>

              <h3>Specifications</h3>

              {product.specifications &&
                Object.entries(product.specifications).map(
                  ([key, value]) => (
                    <div className="spec-row" key={key}>
                      <span>{key}</span>
                      <strong>{value}</strong>
                    </div>
                  )
                )}

              <button
                onClick={() => {
                  addToCart(product);
                  setShowModal(false);
                }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ProductCard;
