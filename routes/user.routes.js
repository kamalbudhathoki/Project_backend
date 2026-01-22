import express from "express";
import auth from "../middleware/auth.middleware.js";
import {
  getUserProfile,
  updateUserProfile
} from "../controllers/user.controller.js";
import { notAllowed } from "../utils/notAllowed.js";

const router = express.Router();

router.route("/:id").get(getUserProfile).put(auth,updateUserProfile).all(notAllowed)

// router.get("/:id", getUserProfile);
// router.put("/:id", auth, updateUserProfile);

export default router;

