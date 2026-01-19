import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./BlogGrid.css"; // reuse your Home page CSS

function Dashboard() {
  const [user, setUser] = useState(null);
  const [savedBlogs, setSavedBlogs] = useState([]);
  const [myBlogs, setMyBlogs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch current user
    fetch("http://localhost:5000/api/users/me", { credentials: "include" })
      .then(res => res.json())
      .then(data => setUser(data.user));

    // Fetch saved blogs
    fetch("http://localhost:5000/api/users/savedblogs", { credentials: "include" })
      .then(res => res.json())
      .then(data => setSavedBlogs(data.savedBlogs || []));

    // Fetch blogs created by this user
    fetch("http://localhost:5000/api/blogs/all", { credentials: "include" })
      .then(res => res.json())
      .then(data => {
        const authored = (data.blogs || []).filter(blog => blog.authorId === user?._id);
        setMyBlogs(authored);
      });
  }, [user?._id]);

  // Delete blog function
  const deleteBlog = async (id) => {
    if (!window.confirm("Delete this blog?")) return;
    await fetch(`http://localhost:5000/api/blogs/delete/${id}`, {
      method: "DELETE",
      credentials: "include",
    });
    setMyBlogs(prev => prev.filter(blog => blog._id !== id));
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div className="dashboard-container">
      <h2>Welcome, {user.name}</h2>

      {/* My Blogs Section */}
      <h3>My Blogs</h3>
      {myBlogs.length === 0 ? (
        <p>You haven't created any blogs yet.</p>
      ) : (
        <div className="blog-grid-container">
          {myBlogs.map(blog => (
            <div className="blog-card" key={blog._id}>
              {blog.image && (
                <img src={`http://localhost:5000${blog.image}`} alt="blog" className="blog-image" />
              )}
              <h3>{blog.title}</h3>
              <p>{blog.description?.substring(0, 100)}...</p>
              <div className="blog-actions">
                <Link to={`/blog/${blog._id}`}>
                  <button>Read More</button>
                </Link>
                <button onClick={() => navigate(`/edit/${blog._id}`)}>✏️ Edit</button>
                <button onClick={() => deleteBlog(blog._id)}>🗑 Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Saved Blogs Section */}
      <h3>Saved Blogs</h3>
      {savedBlogs.length === 0 ? (
        <p>No saved blogs.</p>
      ) : (
        <div className="blog-grid-container">
          {savedBlogs.map(blog => (
            <div className="blog-card" key={blog._id}>
              {blog.image && (
                <img src={`http://localhost:5000${blog.image}`} alt="blog" className="blog-image" />
              )}
              <h3>{blog.title}</h3>
              <p>{blog.description?.substring(0, 100)}...</p>
              <div className="blog-actions">
                <Link to={`/blog/${blog._id}`}>
                  <button>Read More</button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
