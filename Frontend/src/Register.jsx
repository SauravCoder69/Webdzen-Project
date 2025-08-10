import React, { useState } from "react";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer");
  const [message, setMessage] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password, role }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("✅ " + data.message);
        setName("");
        setEmail("");
        setPassword("");
      } else {
        setMessage("❌ " + data.message);
      }
    } catch (error) {
      console.error("Register error:", error);
      setMessage("❌ Server error");
    }
  };

  return (
    <div className="Forms">
      <div className="form-box">
        <h2>Register New User</h2>
        <div style={{ marginTop: "10px", width: "100%", textAlign: "left" }}>
        <label
            htmlFor="role"
            style={{
              fontWeight: "bold",
              marginBottom:"0px",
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
            <option value="staff">Staff</option>
          </select>
          </div>
        
        <form onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <br />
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
        

          <button type="submit">Register</button>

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

export default Register;
