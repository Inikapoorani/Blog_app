import { useState } from "react";

function AddBlog() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);

  const addBlog = async () => {
  if (!title || !description) {
    alert("Title and description required");
    return;
  }

  const formData = new FormData();
  formData.append("title", title);
  formData.append("description", description);
  if (image) formData.append("image", image);

  try {
    const res = await fetch("http://localhost:5000/api/blogs/add", {
      method: "POST",
      credentials: "include",
      body: formData
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Failed to add blog");
      return;
    }

    alert("Blog added successfully ✅");

    setTitle("");
    setDescription("");
    setImage(null);
  } catch (err) {
    alert("Server error");
  }
};

  return (
    <div className="container">
      <h2>Add Blog</h2>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
  key={image ? image.name : "file"}
  type="file"
  accept="image/*"
  onChange={(e) => setImage(e.target.files[0])}
/>
      <button onClick={addBlog}>Add</button>
    </div>
  );
}

export default AddBlog;
