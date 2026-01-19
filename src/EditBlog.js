import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    fetch(`http://localhost:5000/api/blogs/${id}`)
      .then(res => res.json())
      .then(data => {
        setTitle(data.title);
        setDescription(data.description);
      });
  }, [id]);

  const updateBlog = async () => {
    await fetch(`http://localhost:5000/api/blogs/edit/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ title, description })
    });

    navigate(`/blog/${id}`);
  };

  return (
    <div>
      <h2>Edit Blog</h2>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button onClick={updateBlog}>Update</button>
    </div>
  );
}

export default EditBlog;
