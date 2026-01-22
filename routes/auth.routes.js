import express from "express";
import { register, login } from "../controllers/auth.controller.js";
import { notAllowed } from "../utils/notAllowed.js";

const router = express.Router();
router.route('/register')
.post( register)
.all(notAllowed);
router.route('/login')
.post( login)
.all(notAllowed);

export default router;
