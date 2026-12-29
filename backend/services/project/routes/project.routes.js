import express from "express";
import { createProject, deleteProject, getProjectById, getProjects, getStarredProjects, toggleStar } from "../controllers/project.controller.js";

const router = express.Router();

router.post("/", createProject);
router.get("/", getProjects);
router.get("/starred", getStarredProjects);
router.get("/:projectId", getProjectById);
router.patch("/:projectId/star", toggleStar);
router.delete("/:projectId", deleteProject);



export default router;