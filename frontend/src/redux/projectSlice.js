
import { createSlice } from "@reduxjs/toolkit";

const projectSlice = createSlice({
  name: "project",

  initialState: {
    projects: [],
    currentProject: null,
    starredProjects: [],
    loading: false,
    error: null,
  },

  reducers: {
    // Loading state
    setProjectLoading: (state, action) => {
      state.loading = action.payload;
    },

    // Error state
    setProjectError: (state, action) => {
      state.error = action.payload;
    },

    // Set all projects
    setProjects: (state, action) => {
      state.projects = action.payload;
      state.error = null;
    },

    // Set single project
    setCurrentProject: (state, action) => {
      state.currentProject = action.payload;
    },

    // Set starred projects
    setStarredProjects: (state, action) => {
      state.starredProjects = action.payload;
    },

    // Add new project
    addProject: (state, action) => {
      state.projects.unshift(action.payload);

      if (action.payload.starred) {
        state.starredProjects.unshift(action.payload);
      }
    },

    // Update project
    updateProject: (state, action) => {
      const updatedProject = action.payload;

      state.projects = state.projects.map((project) =>
        project._id === updatedProject._id
          ? updatedProject
          : project
      );

      state.starredProjects = state.starredProjects.filter(
        (project) => project._id !== updatedProject._id
      );

      if (updatedProject.starred) {
        state.starredProjects.unshift(updatedProject);
      }

      if (state.currentProject?._id === updatedProject._id) {
        state.currentProject = updatedProject;
      }
    },

    // Remove project
    removeProject: (state, action) => {
      const projectId = action.payload;

      state.projects = state.projects.filter(
        (project) => project._id !== projectId
      );

      state.starredProjects = state.starredProjects.filter(
        (project) => project._id !== projectId
      );

      if (state.currentProject?._id === projectId) {
        state.currentProject = null;
      }
    },

    // Clear project state on logout
    clearProjectState: (state) => {
      state.projects = [];
      state.currentProject = null;
      state.starredProjects = [];
      state.loading = false;
      state.error = null;
    },
  },
});

export const {
  setProjectLoading,
  setProjectError,
  setProjects,
  setCurrentProject,
  setStarredProjects,
  addProject,
  updateProject,
  removeProject,
  clearProjectState,
} = projectSlice.actions;

export default projectSlice.reducer;
