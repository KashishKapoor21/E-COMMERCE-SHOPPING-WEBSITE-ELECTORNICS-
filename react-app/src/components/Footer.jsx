
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        <div className="footer-brand">
          <h2>
            ELECTRO<span>MART</span>
          </h2>
          <p>
            Technology worth having.
            Discover electronics for the way you live.
          </p>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/search">Search</Link>
        </div>

        <div className="footer-links">
          <h3>Account</h3>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
          <Link to="/account">My Account</Link>
          <Link to="/cart">My Cart</Link>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 ElectroMart. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
