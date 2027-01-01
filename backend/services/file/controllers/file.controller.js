import mongoose from "mongoose";
import File from "../models/file.model.js";
import { getFileInfo } from "../utils/fileUtils.js";
import { verifyProjectOwnership } from "../utils/projectService.js";
import { buildTree } from "../utils/buildTree.js";


// Reusable response helper
const projectServiceUnavailable = (res) => {
  return res.status(503).json({
    success: false,
    message: "Project Service is currently unavailable.",
  });
};

// ============================================
// CREATE ROOT FOLDER
// ============================================

export const createRootFolder = async (req, res) => {
  try {
    const { projectName, projectId } = req.body;

    const userId = req.headers["x-user-id"];

    // Validate authenticated user
    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized user.",
      });
    }

    // Validate required fields
    if (
      typeof projectName !== "string" ||
      !projectName.trim() ||
      !projectId
    ) {
      return res.status(400).json({
        success: false,
        message: "Project name and project ID are required.",
      });
    }

    // Validate project ID
    if (!mongoose.Types.ObjectId.isValid(projectId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid project ID.",
      });
    }

    // Verify project ownership through Project Service
    const isProjectOwner = await verifyProjectOwnership(
      projectId,
      userId
    );

    if (!isProjectOwner) {
      return res.status(404).json({
        success: false,
        message: "Project not found.",
      });
    }

    // Check existing root folder
    const existingRootFolder = await File.findOne({
      owner: userId,
      projectId,
      parentId: null,
      type: "folder",
      isDeleted: false,
    });

    if (existingRootFolder) {
      return res.status(409).json({
        success: false,
        message: "Root folder already exists.",
        folder: existingRootFolder,
      });
    }

    // Create root folder
    const rootFolder = await File.create({
      owner: userId,
      projectId,
      parentId: null,
      name: projectName.trim(),
      type: "folder",
      extension: "",
      language: "",
      content: "",
      size: 0,
      isDeleted: false,
    });

    return res.status(201).json({
      success: true,
      message: "Root folder created successfully.",
      folder: rootFolder,
    });
  } catch (error) {
    console.error("Create Root Folder Error:", error);

    if (error.code === "PROJECT_SERVICE_UNAVAILABLE") {
      return projectServiceUnavailable(res);
    }

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Root folder already exists.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

// ============================================
// CREATE FOLDER
// ============================================

export const createFolder = async (req, res) => {
  try {
    const { name, parentId = null, projectId } = req.body;

    const userId = req.headers["x-user-id"];

    // Validate authenticated user
    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized user.",
      });
    }

    // Validate required fields
    if (
      typeof name !== "string" ||
      !name.trim() ||
      !projectId
    ) {
      return res.status(400).json({
        success: false,
        message: "Folder name and project ID are required.",
      });
    }

    // Validate project ID
    if (!mongoose.Types.ObjectId.isValid(projectId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid project ID.",
      });
    }

    // Validate parent folder ID
    if (
      parentId &&
      !mongoose.Types.ObjectId.isValid(parentId)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid parent folder ID.",
      });
    }

    // Verify project ownership through Project Service
    const isProjectOwner = await verifyProjectOwnership(
      projectId,
      userId
    );

    if (!isProjectOwner) {
      return res.status(404).json({
        success: false,
        message: "Project not found.",
      });
    }

    // Verify parent folder
    if (parentId) {
      const parentFolder = await File.findOne({
        _id: parentId,
        owner: userId,
        projectId,
        type: "folder",
        isDeleted: false,
      });

      if (!parentFolder) {
        return res.status(404).json({
          success: false,
          message: "Parent folder not found.",
        });
      }
    }

    // Check duplicate name in the same directory
    const existingFolder = await File.findOne({
      owner: userId,
      projectId,
      parentId,
      name: name.trim(),
      isDeleted: false,
    });

    if (existingFolder) {
      return res.status(409).json({
        success: false,
        message: "A file or folder with this name already exists.",
      });
    }

    // Create folder
    const folder = await File.create({
      owner: userId,
      projectId,
      parentId,
      name: name.trim(),
      type: "folder",
      extension: "",
      language: "",
      content: "",
      size: 0,
      isDeleted: false,
    });

    return res.status(201).json({
      success: true,
      message: "Folder created successfully.",
      folder,
    });
  } catch (error) {
    console.error("Create Folder Error:", error);

    if (error.code === "PROJECT_SERVICE_UNAVAILABLE") {
      return projectServiceUnavailable(res);
    }

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "A file or folder with this name already exists.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

// ============================================
// CREATE FILE
// ============================================

export const createFile = async (req, res) => {
  try {
    const {
      name,
      parentId = null,
      projectId,
      content = "",
    } = req.body;

    const userId = req.headers["x-user-id"];

    // Validate authenticated user
    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized user.",
      });
    }

    // Validate required fields
    if (
      typeof name !== "string" ||
      !name.trim() ||
      !projectId
    ) {
      return res.status(400).json({
        success: false,
        message: "File name and project ID are required.",
      });
    }

    // Validate project ID
    if (!mongoose.Types.ObjectId.isValid(projectId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid project ID.",
      });
    }

    // Validate parent folder ID
    if (
      parentId &&
      !mongoose.Types.ObjectId.isValid(parentId)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid parent folder ID.",
      });
    }

    // Validate content
    if (typeof content !== "string") {
      return res.status(400).json({
        success: false,
        message: "File content must be a string.",
      });
    }

    // Verify project ownership through Project Service
    const isProjectOwner = await verifyProjectOwnership(
      projectId,
      userId
    );

    if (!isProjectOwner) {
      return res.status(404).json({
        success: false,
        message: "Project not found.",
      });
    }

    // Verify parent folder
    if (parentId) {
      const parentFolder = await File.findOne({
        _id: parentId,
        owner: userId,
        projectId,
        type: "folder",
        isDeleted: false,
      });

      if (!parentFolder) {
        return res.status(404).json({
          success: false,
          message: "Parent folder not found.",
        });
      }
    }

    // Get extension and Monaco language
    const { extension, language } = getFileInfo(name.trim());

    // Check duplicate filename
    const existingFile = await File.findOne({
      owner: userId,
      projectId,
      parentId,
      name: name.trim(),
      isDeleted: false,
    });

    if (existingFile) {
      return res.status(409).json({
        success: false,
        message: "A file or folder with this name already exists.",
      });
    }

    // Create file
    const file = await File.create({
      owner: userId,
      projectId,
      parentId,
      name: name.trim(),
      type: "file",
      extension,
      language,
      content,
      size: Buffer.byteLength(content, "utf8"),
      isDeleted: false,
    });

    return res.status(201).json({
      success: true,
      message: "File created successfully.",
      file,
    });
  } catch (error) {
    console.error("Create File Error:", error);

    if (error.code === "PROJECT_SERVICE_UNAVAILABLE") {
      return projectServiceUnavailable(res);
    }

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "A file or folder with this name already exists.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

// ============================================
// UPDATE FILE
// ============================================

export const updateFile = async (req, res) => {
  try {
    const { fileId } = req.params;
    const { name, content } = req.body;

    const userId = req.headers["x-user-id"];

    // Validate authenticated user
    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized user.",
      });
    }

    // Validate file ID
    if (!fileId || !mongoose.Types.ObjectId.isValid(fileId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid file ID.",
      });
    }

    // Validate request body
    if (name === undefined && content === undefined) {
      return res.status(400).json({
        success: false,
        message: "Nothing to update.",
      });
    }

    // Validate filename
    if (
      name !== undefined &&
      (typeof name !== "string" || !name.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "File name cannot be empty.",
      });
    }

    // Validate content
    if (content !== undefined && typeof content !== "string") {
      return res.status(400).json({
        success: false,
        message: "File content must be a string.",
      });
    }

    // Find file belonging to authenticated user
    const file = await File.findOne({
      _id: fileId,
      owner: userId,
      type: "file",
      isDeleted: false,
    });

    if (!file) {
      return res.status(404).json({
        success: false,
        message: "File not found.",
      });
    }

    // Update filename
    if (name !== undefined) {
      const trimmedName = name.trim();

      // Check duplicate filename in the same directory
      const existingFile = await File.findOne({
        _id: { $ne: file._id },
        owner: userId,
        projectId: file.projectId,
        parentId: file.parentId,
        name: trimmedName,
        isDeleted: false,
      });

      if (existingFile) {
        return res.status(409).json({
          success: false,
          message: "A file or folder with this name already exists.",
        });
      }

      // Update extension and Monaco language
      const { extension, language } = getFileInfo(trimmedName);

      file.name = trimmedName;
      file.extension = extension;
      file.language = language;
    }

    // Update content and calculate size
    if (content !== undefined) {
      file.content = content;
      file.size = Buffer.byteLength(content, "utf8");
    }

    await file.save();

    return res.status(200).json({
      success: true,
      message: "File updated successfully.",
      file,
    });
  } catch (error) {
    console.error("Update File Error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "A file or folder with this name already exists.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

// ============================================
// DELETE FILE OR FOLDER
// ============================================

export const deleteFile = async (req, res) => {
  try {
    const { fileId } = req.params;
    const userId = req.headers["x-user-id"];

    // Validate authenticated user
    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized user.",
      });
    }

    // Validate file ID
    if (!fileId || !mongoose.Types.ObjectId.isValid(fileId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid file ID.",
      });
    }

    // Find file or folder
    const file = await File.findOne({
      _id: fileId,
      owner: userId,
      isDeleted: false,
    });

    if (!file) {
      return res.status(404).json({
        success: false,
        message: "File or folder not found.",
      });
    }

    // Recursively soft-delete folder contents
    const deleteFolderRecursively = async (folderId) => {
      const children = await File.find({
        parentId: folderId,
        owner: userId,
        projectId: file.projectId,
        isDeleted: false,
      }).select("_id type");

      for (const child of children) {
        if (child.type === "folder") {
          await deleteFolderRecursively(child._id);
        }

        await File.updateOne(
          {
            _id: child._id,
            owner: userId,
            projectId: file.projectId,
            isDeleted: false,
          },
          {
            $set: { isDeleted: true },
          }
        );
      }
    };

    // Delete descendants first
    if (file.type === "folder") {
      await deleteFolderRecursively(file._id);
    }

    // Delete requested file or folder
    file.isDeleted = true;
    await file.save();

    return res.status(200).json({
      success: true,
      message:
        file.type === "folder"
          ? "Folder and its contents deleted successfully."
          : "File deleted successfully.",
      deletedFileId: file._id,
    });
  } catch (error) {
    console.error("Delete File Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

// ============================================
// GET FILE
// ============================================

export const getFile = async (req, res) => {
  try {
    const { fileId } = req.params;
    const userId = req.headers["x-user-id"];

    // Validate authenticated user
    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized user.",
      });
    }

    // Validate file ID
    if (!fileId || !mongoose.Types.ObjectId.isValid(fileId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid file ID.",
      });
    }

    // Find active file belonging to user
    const file = await File.findOne({
      _id: fileId,
      owner: userId,
      type: "file",
      isDeleted: false,
    }).select("-__v");

    if (!file) {
      return res.status(404).json({
        success: false,
        message: "File not found.",
      });
    }

    // Verify project ownership through Project Service
    const isProjectOwner = await verifyProjectOwnership(
      file.projectId,
      userId
    );

    if (!isProjectOwner) {
      return res.status(404).json({
        success: false,
        message: "Project not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "File fetched successfully.",
      file,
    });
  } catch (error) {
    console.error("Get File Error:", error);

    if (error.code === "PROJECT_SERVICE_UNAVAILABLE") {
      return projectServiceUnavailable(res);
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};


export const getProjectFiles = async (req, res) => {
  try {
    const { projectId } = req.params;
    const userId = req.headers["x-user-id"];

    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized user.",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(projectId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid project ID.",
      });
    }

    const isProjectOwner = await verifyProjectOwnership(
      projectId,
      userId
    );

    if (!isProjectOwner) {
      return res.status(404).json({
        success: false,
        message: "Project not found.",
      });
    }

    const files = await File.find({
      owner: userId,
      projectId,
      isDeleted: false,
    })
      .select("-__v")
      .lean();

    const fileTree = buildTree(files);

    return res.status(200).json({
      success: true,
      message: "Project files fetched successfully.",
      fileTree,
    });
  } catch (error) {
    console.error("Get Project Files Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};