import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import ProtectedRoute from "./ProtectedRoute";
import Home from "./Home";
import Login from "./Login";
import Register from "./Register";
import AddBlog from "./AddBlog";
import Dashboard from "./Dashboard";
import BlogPage from "./BlogPage";
import EditBlog from "./EditBlog";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
         <Route path="/blog/:id" element={<BlogPage />} />
        <Route
          path="/add-blog"
          element={
            <ProtectedRoute>
              <AddBlog />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
           <ProtectedRoute>
              <Dashboard /> 
            </ProtectedRoute>
          }
        />
        <Route path="/edit/:id" element={<EditBlog />} />
      </Routes>
      


    </BrowserRouter>
  );
}
export default App;
