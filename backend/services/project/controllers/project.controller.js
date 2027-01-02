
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



export const getProjects = async (req, res) => {
  try {
    // Get authenticated user's MongoDB ID from API Gateway
    const userId = req.headers["x-user-id"];

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. User ID not found.",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID.",
      });
    }

    // Fetch only projects belonging to this user
    const projects = await Project.find({
      owner: userId,
    })
      .sort({ lastOpenedAt: -1 })
      .select("-__v");

    return res.status(200).json({
      success: true,
      message: "Projects fetched successfully.",
      totalProjects: projects.length,
      projects,
    });
  } catch (error) {
    console.error("Get Projects Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch projects.",
    });
  }
};



export const getProjectById = async (req, res) => {
  try {
    const userId = req.headers["x-user-id"];
    const { projectId } = req.params;

    // Check authentication
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. User ID not found.",
      });
    }

    // Validate user ID
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID.",
      });
    }

    // Validate project ID
    if (!mongoose.Types.ObjectId.isValid(projectId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid project ID.",
      });
    }

    // Find project belonging to the authenticated user
    const project = await Project.findOne({
      _id: projectId,
      owner: userId,
    }).select("-__v");

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found.",
      });
    }

     project.lastOpenedAt=new Date();
     await project.save();
    return res.status(200).json({
      success: true,
      message: "Project fetched successfully.",
      project,
    });
  } catch (error) {
    console.error("Get Project By ID Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch project.",
    });
  }
};

export const getStarredProjects = async (req, res) => {
  try {
    const userId = req.headers["x-user-id"];

    // Check authentication
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. User ID not found.",
      });
    }

    // Validate user ID
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID.",
      });
    }

    // Find user's starred projects
    const projects = await Project.find({
      owner: userId,
      starred: true,
    })
      .sort({ lastOpenedAt: -1 })
      .select("-__v");

    return res.status(200).json({
      success: true,
      message: "Starred projects fetched successfully.",
      totalProjects: projects.length,
      projects,
    });
  } catch (error) {
    console.error("Get Starred Projects Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch starred projects.",
    });
  }
};


export const toggleStar = async (req, res) => {
  try {
    const userId = req.headers["x-user-id"];
    const { projectId } = req.params;

    // Check authentication
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. User ID not found.",
      });
    }

    // Validate IDs
    if (
      !mongoose.Types.ObjectId.isValid(userId) ||
      !mongoose.Types.ObjectId.isValid(projectId)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID or project ID.",
      });
    }

    // Find project owned by the authenticated user
    const project = await Project.findOne({
      _id: projectId,
      owner: userId,
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found.",
      });
    }

    // Toggle star status
    project.starred = !project.starred;

    await project.save();

    return res.status(200).json({
      success: true,
      message: project.starred
        ? "Project added to starred successfully."
        : "Project removed from starred successfully.",
      project,
    });
  } catch (error) {
    console.error("Toggle Star Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update project star status.",
    });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const userId = req.headers["x-user-id"];
    const { projectId } = req.params;

    // Check authentication
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. User ID not found.",
      });
    }

    // Validate IDs
    if (
      !mongoose.Types.ObjectId.isValid(userId) ||
      !mongoose.Types.ObjectId.isValid(projectId)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID or project ID.",
      });
    }

    // Delete only the project owned by this user
    const project = await Project.findOneAndDelete({
      _id: projectId,
      owner: userId,
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Project deleted successfully.",
      deletedProjectId: project._id,
    });
  } catch (error) {
    console.error("Delete Project Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete project.",
    });
  }
};


export const verifyProject = async (req, res) => {
  try {
    const { projectId } = req.params;
    const userId = req.headers["x-user-id"];

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized user.",
      });
    }

    const project = await Project.findOne({
      _id: projectId,
      owner: userId,
    }).select("_id");

    if (!project) {
      return res.status(404).json({
        success: true,
        owned: false,
      });
    }

    return res.status(200).json({
      success: true,
      owned: true,
    });
  } catch (error) {
    console.error("Verify Project Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};


export const verifyProjectOwnership = async (req, res) => {
  try {
    const { projectId } = req.params;
    const userId = req.headers["x-user-id"];

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "User ID missing",
      });
    }

    const project = await Project.findOne({
      _id: projectId,
      owner: userId,
    });

    return res.status(200).json({
      success: true,
      owned: !!project,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};