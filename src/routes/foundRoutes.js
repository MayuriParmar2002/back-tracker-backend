import express from "express";
import multer from "multer";
import {
  createFoundItem,
  getFoundItems,
} from "../controllers/foundController.js";

const router = express.Router();

// Multer config (for image upload)
const upload = multer({ dest: "uploads/" });

// Routes
router.post("/", upload.single("image"), createFoundItem);
router.get("/", getFoundItems);

export default router;
