import express from "express";
import {
  searchItems,
  getAllItems,
} from "../controllers/itemController.js";

const router = express.Router();

// Routes
router.get("/search", searchItems);
router.get("/", getAllItems);

export default router;
