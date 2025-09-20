import express from "express";
import multer from "multer";
import {
  createLost,
  getLost
} from "../controllers/lostController.js";

const router = express.Router();

// Multer config (for image upload)
const upload = multer({ dest: "uploads/" });

// Routes
router.post("/", upload.single("image"), createLost);
router.get("/", getLost);

export default router;
