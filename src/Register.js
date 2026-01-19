import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submitForm = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:5000/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          name,
          email,
          password,
          role
        })
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Registration failed");
        return;
      }
      navigate("/login");
    } catch (err) {
      setError("Server error");
    }
  };

  return (
    <form onSubmit={submitForm}>
      <h2>Register</h2>
      Name:<input type="text" onChange={(e) => setName(e.target.value)} />
      <br />
      Email: <input type="email" onChange={(e) => setEmail(e.target.value)} />
      <br />
      Password: <input type="password" onChange={(e) => setPassword(e.target.value)}/>
      <br />
      Role:<input type="text" onChange={(e)=>setRole(e.target.value)}/><br />
      <button type="submit">Register</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}
export default Register;
