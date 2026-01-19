import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/users/me", {
      credentials: "include"
    })
      .then(res => {
        if (res.ok) setIsLoggedIn(true);
      })
      .catch(() => setIsLoggedIn(false));
  }, []);

  const handleAuth = async () => {
    if (isLoggedIn) {
      await fetch("http://localhost:5000/api/users/logout", {
        method: "POST",
        credentials: "include"
      });
      setIsLoggedIn(false);
      navigate("/login");
    } else {
      navigate("/login");
    }
  };
  return (
    <nav className="navbar">
      <Link to="/">Home</Link>
      <Link to="/register">Register</Link>
      <Link to="/add-blog">Add Blog</Link>
      <Link to="/dashboard">Dashboard</Link>
      <button onClick={handleAuth}>
        {isLoggedIn ? "Logout" : "Login"}
      </button>
    </nav>
  );
};

export default Navbar;
