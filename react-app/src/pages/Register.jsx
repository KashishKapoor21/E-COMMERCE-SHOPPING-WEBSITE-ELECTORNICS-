
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = (event) => {
    event.preventDefault();

    const user = { name, email, password };

    localStorage.setItem("electromart-user", JSON.stringify(user));

    alert("Registration successful! Please login.");
    navigate("/login");
  };

  return (
    <main className="section auth-page">
      <div className="auth-card">
        <span className="section-label">JOIN ELECTROMART</span>
        <h2>Create Account</h2>
        <p>Register to get started.</p>

        <form onSubmit={handleRegister}>
          <label>Full Name</label>
          <input
            type="text"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter your name"
          />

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
            minLength="6"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Create a password"
          />

          <button type="submit" className="primary-button">
            Create Account
          </button>
        </form>

        <p>
          Already registered? <Link to="/login">Login</Link>
        </p>
      </div>
    </main>
  );
}

export default Register;
