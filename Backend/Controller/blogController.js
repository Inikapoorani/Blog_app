import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Blog from "../Models/blogSchema.js";

export const addBlog = async (req, res) => {
  try{
  const { title,description } = req.body;
  if (!title||!description) {
    return res.status(400).json({ message: "Title andDescription required" });
  }
  const blog = await Blog.create({
    title,
    description,
    authorId: req.user._id,
    image: req.file ? `/uploads/${req.file.filename}` : null
  });
  await blog.save();
    res.status(201).json(blog);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
export const editBlog = async (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;

  const blog = await Blog.findById(id);
  if (!blog) return res.status(404).json({ message: "Blog not found" });

  if (blog.authorId.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "Not authorized" });
  }

  blog.title = title || blog.title;
  blog.description = description || blog.description;

  if (req.file) {
    blog.image = `/uploads/${req.file.filename}`;
  }

  await blog.save();
  res.json({ message: "Blog updated", blog });
};

export const deleteBlog = async (req, res) => {
  const { id } = req.params;
  const blog = await Blog.findById(id);
  if (!blog) {
    return res.status(404).json({ message: "Blog not found" });
  }
  if (
    blog.authorId.toString() !== req.user._id.toString() &&
    req.user.role !== "admin"
  ) {
    return res.status(403).json({ message: "Not authorized" });
  }
  await blog.deleteOne();
  res.json({ message: "Blog deleted successfully" });
};
export const like = async (req, res) => {
  const { id } = req.params;
  const blog = await Blog.findById(id);

  if (!blog) {
    return res.status(404).json({ message: "Blog not found" });
  }

  const userId = req.user._id;

  const index = blog.likes.findIndex(
    uid => uid.toString() === userId.toString()
  );

  if (index !== -1) {
    blog.likes.splice(index, 1); // unlike
  } else {
    blog.likes.push(userId); // like
  }

  await blog.save();

  res.json({
    likes: blog.likes
  });
};
export const allBlogs = async (req, res) => {
  const blogs = await Blog.find({});
  res.status(200).json({blogs});
}
export const getBlogById = async (req, res) => {
  const blog = await Blog.findById(req.params.id)
    .populate("comments.userId", "name");

  if (!blog) {
    return res.status(404).json({ message: "Blog not found" });
  }

  res.json(blog);
};

export const addComment = async (req, res) => {
  try {
    const { message } = req.body; 

    if (!message) {
      return res.status(400).json({ msg: "Comment message is required" });
    }

    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({ msg: "Blog not found" });
    }

    blog.comments.push({
      userId: req.user.id, 
      message: message
    });

    await blog.save();

    res.status(200).json(blog);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};










