import express from "express";
import auth from "../middleware/auth.middleware.js";
import {
  getUserProfile,
  searchUsers,
  updateUserProfile
} from "../controllers/user.controller.js";
import { notAllowed } from "../utils/notAllowed.js";
import { checkFile } from "../middleware/checkFile.js";
import { validate, validateQuery } from "../middleware/validate.middleware.js";
import { updateUserProfileSchema, searchUsersSchema } from "../validations/schemas.js";

const router = express.Router();
router.route("/search").get(validateQuery(searchUsersSchema), searchUsers).all(notAllowed);

router.route("/:id").get(getUserProfile).put(auth,checkFile,validate(updateUserProfileSchema),updateUserProfile).all(notAllowed)





export default router;

