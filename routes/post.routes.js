import express from "express";
import auth from "../middleware/auth.middleware.js";
import {
  createPost,
  getPosts,
  updatePost,
  deletePost
} from "../controllers/post.controller.js";
import { notAllowed } from "../utils/notAllowed.js";
import { checkFile, updateCheckFile } from "../middleware/checkFile.js";


const router = express.Router();



router.route("/").get(getPosts).post(auth,checkFile,createPost).all(notAllowed)

// router.get("/", getPosts);
// router.post("/", auth, createPost);

router.route("/:id").put(auth,updateCheckFile,updatePost).delete(auth,deletePost).all(notAllowed)
// router.put("/:id", auth, updatePost);
// router.delete("/:id", auth, deletePost);

export default router;
