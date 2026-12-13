
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  function scrollToSection(sectionId) {
    if (location.pathname === "/") {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth"
        });
      }, 100);
    }
  }

  return (
    <header className="navbar">
      <Link to="/" className="logo">
        ELECTRO<span>MART</span>
      </Link>

      <nav>
        <Link
          to="/#categories"
          onClick={() => scrollToSection("categories")}
        >
          Categories
        </Link>

        <Link to="/products">Products</Link>

        <Link
          to="/#deals"
          onClick={() => scrollToSection("deals")}
        >
          Deals
        </Link>
      </nav>

      <div className="nav-actions">
        <Link to="/search" className="search-btn">
          Search
        </Link>

        <Link to="/cart" className="cart-btn">
          Cart
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
