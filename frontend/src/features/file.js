// src/features/File.js

import api from "../../utils/axios";

// Fetch complete project file tree
export const getProjectFiles = async (projectId) => {
  const { data } = await api.get(`/api/files/project/${projectId}`);
  return data;
};

// Create root folder
export const createRootFolder = async (projectId, name) => {
  const { data } = await api.post("/api/files/root", {
    projectId,
    name,
  });

  return data;
};

// Create nested folder
export const createFolder = async (payload) => {
  const { data } = await api.post("/api/files/folder", payload);
  return data;
};

// Create file
export const createFile = async (payload) => {
  const { data } = await api.post("/api/files", payload);
  return data;
};

// Get a single file
export const getFile = async (fileId) => {
  const { data } = await api.get(`/api/files/${fileId}`);
  return data;
};

// Update file content or name
export const updateFile = async (fileId, payload) => {
  const { data } = await api.patch(`/api/files/${fileId}`, payload);
  return data;
};

// Delete file or folder
export const deleteFile = async (fileId) => {
  const { data } = await api.delete(`/api/files/${fileId}`);
  return data;
};