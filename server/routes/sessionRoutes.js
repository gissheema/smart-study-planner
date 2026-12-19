
import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {
  createSession,
  getSessions,
  getSessionById,
  updateSession,
  deleteSession,
  updateSessionStatus
} from "../controllers/sessionController.js";

const router = express.Router();

// All routes below require authentication
router.use(authMiddleware);

// CREATE
router.post("/", createSession);

// READ ALL
router.get("/", getSessions);

// READ SINGLE
router.get("/:id", getSessionById);

// UPDATE
router.put("/:id", updateSession);

// UPDATE STATUS
router.patch("/:id/status", updateSessionStatus);

// DELETE
router.delete("/:id", deleteSession);

export default router;
