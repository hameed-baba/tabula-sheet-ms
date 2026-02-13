import express from "express";
import authRouter from "./authRoutes.js";
import userRoutes from "./userRoutes.js";
const router = express.Router();

router.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "API Management System is running",
    timestamp: new Date().toISOString(),
    version: "1.0.0",
  });
});

router.use("/auth", authRouter);
router.use("/user", userRoutes);

export default router;
