
import mongoose from "mongoose";

const fileSchema = new mongoose.Schema(
  {
    // User who owns this file or folder
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    // Parent folder ID (null means root directory)
    parentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "File",
      default: null,
      index: true,
    },

    // Project reference
    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
      index: true,
    },

    // File or folder name
    name: {
      type: String,
      required: [true, "File or folder name is required"],
      trim: true,
      maxlength: 255,
    },

    // File or folder
    type: {
      type: String,
      enum: ["file", "folder"],
      required: true,
    },

    // File extension (js, jsx, css, html, etc.)
    extension: {
      type: String,
      default: "",
      lowercase: true,
      trim: true,
    },

    // Programming language
    language: {
      type: String,
      default: "plaintext",
      trim: true,
    },

    // File content
    content: {
      type: String,
      default: "",
    },

    // File size in bytes
    size: {
      type: Number,
      default: 0,
      min: 0,
    },

    // Soft delete
    isDeleted: {
      type: Boolean,
      default: false,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate names inside the same directory.
// Root-level files are also supported.
fileSchema.index(
  {
    owner: 1,
    projectId: 1,
    parentId: 1,
    name: 1,
  },
  {
    unique: true,
    partialFilterExpression: {
      isDeleted: false,
    },
  }
);

// Query optimization
fileSchema.index({
  projectId: 1,
  parentId: 1,
  isDeleted: 1,
});

const File = mongoose.model("File", fileSchema);

export default File;
