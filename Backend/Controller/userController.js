import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../Models/userSchema.js";
import Blog from "../Models/blogSchema.js";

export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      name,
      email,
      password: hashedPassword,
      role 
    });

    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

export const loginUser = async (req, res) => {
  try {
    console.log("login");
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { userId: user._id,name:user.name,role:user.role,email:user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "strict",
      secure: false
    });
    res.json({ message: "Login successful" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
export const logoutUser = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "strict",
    secure: false
  });

  res.json({ message: "Logged out successfully" });
};
export const userDashboard = (req, res) => {
  if(!req.cookies.token) res.status(401).json({message : "No token"});
  try{
    const decoded = jwt.verify(req.cookies.token,process.env.JWT_SECRET);
    res.status(200).json({message : `welcome ${decoded.name} your role : ${decoded.role}`,role:decoded.role});
  }
  catch{
    res.status(401).json({message : "Inavalid token"});
  }
};
export const me = (req, res) => {
  res.json({
    user: req.user
  });
}; 
export const saveBlog = async (req, res) => {
  const { id } = req.params; 

  const blog = await Blog.findById(id);
  if (!blog) {
    return res.status(404).json({ message: "Blog not found" });
  }
  const user = await User.findById(req.user._id);
  if (user.savedBlogs.includes(id)) {
    user.savedBlogs.pull(id); 
    await user.save();
    return res.json({ message: "Blog removed from saved" });
  }
  user.savedBlogs.push(id); 
  await user.save();
  res.json({ message: "Blog saved successfully" });
};
export const SavedBlogs = async (req, res) => {
  const user = await User.findById(req.user._id)
    .populate("savedBlogs");

  res.json({
    savedBlogs: user.savedBlogs
  });
};
 


    








