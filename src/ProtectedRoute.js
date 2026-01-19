import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const [loading, setLoading] = useState(true);
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    fetch("http://localhost:5000/api/users/me", {
      method: "GET",
      credentials: "include" 
    })
      .then((res) => {
        if (res.ok) {
          setIsAuth(true);
        }
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;
  if (!isAuth) return <Navigate to="/login" />;

  return children;
}

export default ProtectedRoute;
