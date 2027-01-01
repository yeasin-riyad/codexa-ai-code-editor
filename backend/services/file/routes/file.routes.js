import express from "express";

import {
  createRootFolder,
  createFolder,
  createFile,
  updateFile,
  deleteFile,
  getFile,
  getProjectFiles,
} from "../controllers/file.controller.js";

const router = express.Router();

// Create root folder for a project
router.post("/root", createRootFolder);

// Create folder inside a project
router.post("/folder", createFolder);

// Create file inside a project
router.post("/", createFile);

// Get complete project file tree
router.get("/project/:projectId", getProjectFiles);

// Get a specific file
router.get("/:fileId", getFile);

// Update a specific file
router.patch("/:fileId", updateFile);

// Delete a file or folder
router.delete("/:fileId", deleteFile);

export default router;