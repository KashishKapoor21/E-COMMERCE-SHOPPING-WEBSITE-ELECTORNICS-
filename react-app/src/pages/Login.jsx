
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (event) => {
    event.preventDefault();

    const savedUser = JSON.parse(
      localStorage.getItem("electromart-user") || "null"
    );

    if (
      savedUser &&
      savedUser.email === email &&
      savedUser.password === password
    ) {
      localStorage.setItem("electromart-logged-in", "true");
      alert("Login successful!");
      navigate("/account");
    } else {
      alert("Invalid email or password. Please register first.");
    }
  };

  return (
    <main className="section auth-page">
      <div className="auth-card">
        <span className="section-label">WELCOME BACK</span>
        <h2>Login</h2>
        <p>Login to your ElectroMart account.</p>

        <form onSubmit={handleLogin}>
          <label>Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email"
          />

          <label>Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your password"
          />

          <button type="submit" className="primary-button">
            Login
          </button>
        </form>

        <p>
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </main>
  );
}

export default Login;
