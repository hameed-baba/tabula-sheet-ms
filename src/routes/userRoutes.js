import express from "express";
import {
  register,
  getUser,
  getAllUsers,
  updateUser,
  deleteUser,
} from "../controller/userController.js";
import { authenticate } from "../middleware/auth.js";
import {
  registerValidation,
  updateUserValidation,
  userIdValidation,
} from "../middleware/validation.js";

const router = express.Router();

router.post("/", registerValidation, register);
router.get("/", authenticate, getAllUsers);
router.get("/:id", authenticate, userIdValidation, getUser);
router.put("/:id", authenticate, updateUserValidation, updateUser);
router.delete("/:id", authenticate, userIdValidation, deleteUser);

export default router;
