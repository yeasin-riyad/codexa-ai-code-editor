
import api from "../../utils/axios";

// Create Project
export const createProject = async (projectData) => {
  try {
    const { data } = await api.post("/api/projects", projectData);
    return data;
  } catch (error) {
    console.error("Create Project Error:", error);
    return null;
  }
};

// Get All Projects
export const getProjects = async () => {
  try {
    const { data } = await api.get("/api/projects");
    return data;
  } catch (error) {
    console.error("Get Projects Error:", error);
    return null;
  }
};

// Get Project By ID
export const getProjectById = async (projectId) => {
  try {
    const { data } = await api.get(`/api/projects/${projectId}`);
    return data;
  } catch (error) {
    console.error("Get Project By ID Error:", error);
    return null;
  }
};

// Get Starred Projects
export const getStarredProjects = async () => {
  try {
    const { data } = await api.get("/api/projects/starred");
    return data;
  } catch (error) {
    console.error("Get Starred Projects Error:", error);
    return null;
  }
};

// Toggle Star
export const toggleStar = async (projectId) => {
  try {
    const { data } = await api.patch(
      `/api/projects/${projectId}/star`
    );
    return data;
  } catch (error) {
    console.error("Toggle Star Error:", error);
    return null;
  }
};

// Delete Project
export const deleteProject = async (projectId) => {
  try {
    const { data } = await api.delete(
      `/api/projects/${projectId}`
    );
    return data;
  } catch (error) {
    console.error("Delete Project Error:", error);
    return null;
  }
};
