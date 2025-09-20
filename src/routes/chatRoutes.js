import express from "express";
import {
  saveMessage,
  getMessages,
} from "../controllers/chatController.js";

const router = express.Router();

// Routes
router.post("/", saveMessage);
router.get("/", getMessages);

export default router;
