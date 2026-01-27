import express from "express";
import { register, login } from "../controllers/auth.controller.js";
import { notAllowed } from "../utils/notAllowed.js";
import { validate } from "../middleware/validate.middleware.js";
import { registerSchema, loginSchema } from "../validations/schemas.js";

const router = express.Router();
router.route('/register')
.post(validate(registerSchema), register)
.all(notAllowed);
router.route('/login')
.post(validate(loginSchema), login)
.all(notAllowed);

export default router;
