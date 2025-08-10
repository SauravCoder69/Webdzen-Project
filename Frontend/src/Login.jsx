import React, { useState } from "react";
import { Link } from "react-router-dom";


function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [role, setRole] = useState("customer");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password,role }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("✅" + data.message);
        setEmail("");
        setPassword("");
      } else {
        setMessage("❌" + data.message);
      }
    } catch (error) {
      setMessage("Server error");
      console.error("Login error:", error);
    }
  };

  return (
    <div className="Forms">
      <div className="form-box">
        <h2>Login Page</h2>

        <div style={{ marginTop: "10px", width: "100%", textAlign: "left" }}>
          <label
            htmlFor="role"
            style={{
              fontWeight: "bold",
              marginBottom: "0px",
              display: "block",
              marginLeft: "8px",
            }}
          >
            Select Role:
          </label>
          <select
            id="role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #ccc",
              fontSize: "15px",
              margin: "8px" ,
              marginLeft: "0px",
              marginRight: "0px",
            }}
          >
            <option value="customer">Customer</option>
        
            <option value="admin">Admin</option>
          </select>
        </div>



        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <br />
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <br />

          <button type="submit">Login</button>

          {role === "admin" && (
  <p style={{ marginTop: "10px" }}>
    <Link to="/register">Register a new user</Link>
  </p>
)}



          

          {message && (
            <p style={{ color: message.includes("✅") ? "green" : "red" }}>
              {message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default Login;
