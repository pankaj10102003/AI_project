import express from "express";
import protect from "../middlewares/auth.middleware.js";
import {
  generateWebsite,
  downloadWebsite,
  getMyWebsites,
} from "../controllers/website.controller.js";

const router = express.Router();

router.post("/generate", protect, generateWebsite);
router.get("/download/:id", protect, downloadWebsite);
router.get("/my", protect, getMyWebsites);

export default router;
