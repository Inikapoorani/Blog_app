import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function BlogPage() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [comment, setComment] = useState("");
  const [user, setUser] = useState(null);
  const [saved, setSaved] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch current user
    fetch("http://localhost:5000/api/users/me", { credentials: "include" })
      .then(res => res.json())
      .then(data => setUser(data.user));

    // Fetch blog details
    fetch(`http://localhost:5000/api/blogs/${id}`, { credentials: "include" })
      .then(res => res.json())
      .then(data => {
        setBlog(data);
        if (data.savedByUser) setSaved(true); // Optional: depends on backend
      });
  }, [id]);

  // Toggle Save
  const toggleSave = async () => {
    const res = await fetch(`http://localhost:5000/api/users/save/${id}`, {
      method: "PATCH",
      credentials: "include",
    });
    if (res.ok) setSaved(!saved);
  };

  // Toggle Like
  const toggleLike = async () => {
    const res = await fetch(`http://localhost:5000/api/blogs/like/${id}`, {
      method: "PUT",
      credentials: "include",
    });
    const data = await res.json();
    setBlog(prev => ({ ...prev, likes: data.likes || [] }));
  };

  // Delete Blog
  const deleteBlog = async () => {
    if (!window.confirm("Delete this blog?")) return;
    await fetch(`http://localhost:5000/api/blogs/delete/${id}`, {
      method: "DELETE",
      credentials: "include",
    });
    navigate("/"); // redirect to home after deletion
  };

  // Add Comment
  const addComment = async () => {
    if (!comment.trim()) return;

    const res = await fetch(`http://localhost:5000/api/blogs/comment/${id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ message: comment }),
    });

    const data = await res.json();
    if (res.ok) {
      setBlog(prev => ({
        ...prev,
        comments: [...(prev.comments || []), { message: comment, userId: { name: "You" } }],
      }));
      setComment("");
    }
  };

  if (!blog) return <p>Loading...</p>;

  return (
    <div className="blog-page-container">
      {blog.image && (
        <img src={`http://localhost:5000${blog.image}`} alt="blog" className="blog-image" />
      )}
      <h2>{blog.title}</h2>
      <p>{blog.description}</p>

      <div className="blog-actions">
        {!user || user._id !== blog.authorId ? (
          <button onClick={toggleSave}>{saved ? "Unsave" : "Save"}</button>
        ) : null}

        <button onClick={toggleLike}>❤️ Like ({blog.likes?.length || 0})</button>

        {user && user._id === blog.authorId && (
          <>
            <button onClick={() => navigate(`/edit/${blog._id}`)}>✏️ Edit</button>
            <button onClick={deleteBlog}>🗑 Delete</button>
          </>
        )}
      </div>

      <h3>Comments</h3>
      {(blog.comments || []).map((c, index) => (
        <p key={index}>
          <b>{c.userId?.name || "User"}:</b> {c.message}
        </p>
      ))}

      <textarea
        placeholder="Add a comment"
        value={comment}
        onChange={e => setComment(e.target.value)}
      />
      <br />
      <button onClick={addComment}>Comment</button>
    </div>
  );
}

export default BlogPage;
