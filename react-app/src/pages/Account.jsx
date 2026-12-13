
import { Link, useNavigate } from "react-router-dom";

function Account() {
  const navigate = useNavigate();

  const isLoggedIn =
    localStorage.getItem("electromart-logged-in") === "true";

  const user = JSON.parse(
    localStorage.getItem("electromart-user") || "null"
  );

  const handleLogout = () => {
    localStorage.removeItem("electromart-logged-in");
    alert("You have been logged out.");
    navigate("/login");
  };

  if (!isLoggedIn || !user) {
    return (
      <main className="section">
        <h2>Please login to view your account.</h2>
        <Link to="/login" className="primary-button">Login</Link>
      </main>
    );
  }

  return (
    <main className="section account-page">
      <span className="section-label">MY ELECTROMART</span>
      <h2>My Account</h2>

      <div className="account-card">
        <h3>Welcome, {user.name}!</h3>
        <p>Email: {user.email}</p>

        <Link to="/cart" className="primary-button">
          View My Cart
        </Link>

        <button onClick={handleLogout} className="remove-btn">
          Logout
        </button>
      </div>
    </main>
  );
}

export default Account;
