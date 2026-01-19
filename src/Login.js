import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const submitForm = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch("http://localhost:5000/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Login failed");
        return;
      }
      navigate("/dashboard");
    } catch (err) {
      setError("Server error");
    }
  };

  return (
    <form onSubmit={submitForm}>
      <h2>Login</h2>
        Email:<input type="email" placeholder="email" onChange={(e) => setEmail(e.target.value)}/>
      <br />
        Password:<input type="password" onChange={(e) => setPassword(e.target.value)}/>
      <br />
      <button type="submit">Login</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}

export default Login;
