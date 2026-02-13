import express from "express";
import { login } from "../controller/authController.js";
import { loginValidation } from "../middleware/validation.js";

const router = express.Router();

router.post("/login", loginValidation, login);

export default router;
