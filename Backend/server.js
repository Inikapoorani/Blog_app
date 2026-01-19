import express from "express";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

import {userRoutes} from "./Routes/userRoutes.js";
import {blogRoutes} from "./Routes/blogRoutes.js";

const app = express();

process.env.JWT_SECRET = "mysecretkey";

app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true
  })
);

app.use("/api/users", userRoutes);
app.use("/api/blogs", blogRoutes);

app.get("/", (req, res) => {
  res.send("Backend server running ");
});

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

mongoose
  .connect("mongodb://127.0.0.1:27017/blogApp")
  .then(() => console.log("MongoDB connected "))
  .catch((err) => console.error("Mongo error:", err));


app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
