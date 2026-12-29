
import mongoose from "mongoose";
import Project from "../models/project.model.js";

export const createProject = async (req, res) => {
  try {
    // 1. Get authenticated user ID from API Gateway
    const userId = req.headers["x-user-id"];

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. User ID not found.",
      });
    }

    // 2. Validate MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID.",
      });
    }

    // 3. Get project information
    const { name, description } = req.body;

    // 4. Validate required fields
    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Project name is required.",
      });
    }

    // 5. Create new project
    const project = await Project.create({
      owner: userId,
      name: name.trim(),
      description: description?.trim() || "",
    });

    // 6. Send response
    return res.status(201).json({
      success: true,
      message: "Project created successfully.",
      project,
    });

  } catch (error) {
    console.error("Create Project Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create project.",
    });
  }
};
