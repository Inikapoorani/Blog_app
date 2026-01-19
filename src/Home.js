import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./BlogGrid.css";

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const [savedBlogIds, setSavedBlogIds] = useState([]);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // 🔹 LOAD DATA
  useEffect(() => {
    // All blogs
    fetch("http://localhost:5000/api/blogs/all", { credentials: "include" })
      .then(res => res.json())
      .then(data => setBlogs(data.blogs || []));

    // Saved blogs
    fetch("http://localhost:5000/api/users/savedblogs", { credentials: "include" })
      .then(res => res.json())
      .then(data =>
        setSavedBlogIds(data.savedBlogs ? data.savedBlogs.map(b => b._id) : [])
      );

    // Current user
    fetch("http://localhost:5000/api/users/me", { credentials: "include" })
      .then(res => res.json())
      .then(data => setUser(data.user));
  }, []);

  // 🔹 DELETE BLOG
  const deleteBlog = async (id) => {
    if (!window.confirm("Delete this blog?")) return;

    await fetch(`http://localhost:5000/api/blogs/delete/${id}`, {
      method: "DELETE",
      credentials: "include",
    });

    setBlogs(prev => prev.filter(blog => blog._id !== id));
  };

  // 🔹 SAVE / UNSAVE
  const toggleSave = async (id) => {
    await fetch(`http://localhost:5000/api/users/save/${id}`, {
      method: "PATCH",
      credentials: "include",
    });

    setSavedBlogIds(prev =>
      prev.includes(id)
        ? prev.filter(bid => bid !== id)
        : [...prev, id]
    );
  };

  // 🔹 LIKE / UNLIKE
  const toggleLike = async (id) => {
    const res = await fetch(`http://localhost:5000/api/blogs/like/${id}`, {
      method: "PUT",
      credentials: "include",
    });

    const data = await res.json();

    setBlogs(prev =>
      prev.map(blog =>
        blog._id === id ? { ...blog, likes: data.likes || [] } : blog
      )
    );
  };

  return (
    <div className="blog-grid-container">
      {blogs.map(blog => (
        <div className="blog-card" key={blog._id}>
          {blog.image && (
            <img
              src={`http://localhost:5000${blog.image}`}
              alt="blog"
              className="blog-image"
            />
          )}

          <h3>{blog.title}</h3>
          <p>{blog.description?.substring(0, 100)}...</p>

          <div className="blog-actions">
            <Link to={`/blog/${blog._id}`}>
              <button>Read More</button>
            </Link>

            <button onClick={() => toggleSave(blog._id)}>
              {savedBlogIds.includes(blog._id) ? "Unsave" : "Save"}
            </button>

            <button onClick={() => toggleLike(blog._id)}>
              ❤️ {blog.likes?.length || 0}
            </button>

            {/* ONLY AUTHOR CAN EDIT / DELETE */}
            {user && user._id === blog.authorId && (
              <>
                <button onClick={() => navigate(`/edit/${blog._id}`)}>
                  ✏️ Edit
                </button>
                <button onClick={() => deleteBlog(blog._id)}>
                  🗑 Delete
                </button>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Home;
