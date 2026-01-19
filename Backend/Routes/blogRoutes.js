import express from "express";
import multer from "multer";
import{addBlog,editBlog,deleteBlog,allBlogs,getBlogById,like,addComment} from "../Controller/blogController.js";
import authMiddleware from "../Middleware/authMiddleware.js";
const router = express.Router();
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // create uploads folder
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });
router.post("/add", authMiddleware, upload.single("image"),addBlog);
router.put("/edit/:id", authMiddleware, editBlog);
router.delete("/delete/:id", authMiddleware, deleteBlog);
router.put("/like/:id", authMiddleware, like);
router.post("/comment/:id",authMiddleware,addComment);
router.get("/all",allBlogs);
router.get("/:id", getBlogById);
export const blogRoutes=router;