import express from "express";
import Joi from "joi";
import auth from "../middleware/auth.middleware.js";
import {
  createPost,
  getPosts,
  updatePost,
  deletePost,
  likePost,
  unlikePost,
  addComment,
  deleteComment,
  searchPosts,
  getUserPosts,
} from "../controllers/post.controller.js";
import { notAllowed } from "../utils/notAllowed.js";
import { checkFile } from "../middleware/checkFile.js";
import { validate, validateQuery } from "../middleware/validate.middleware.js";
import {
  createPostSchema,
  updatePostSchema,
  likeUnlikeSchema,
  addCommentSchema,
} from "../validations/schemas.js";

const router = express.Router();

router.route("/search").get(validateQuery(Joi.object({ q: Joi.string().min(1).required() })), searchPosts).all(notAllowed);
router.route("/user/:userId").get(getUserPosts).all(notAllowed);
router.route("/like").post(auth, validate(likeUnlikeSchema), likePost).all(notAllowed);
router.route("/unlike").post(auth, validate(likeUnlikeSchema), unlikePost).all(notAllowed);
router.route("/:postId/comments").post(auth, validate(addCommentSchema), addComment).all(notAllowed);
router.route("/:postId/comments/:commentId").delete(auth, deleteComment).all(notAllowed);
router.route("/").get(getPosts).post(auth,checkFile,validate(createPostSchema),createPost).all(notAllowed);
router.route("/:id").put(auth,checkFile,validate(updatePostSchema),updatePost).delete(auth,deletePost).all(notAllowed);




export default router;
