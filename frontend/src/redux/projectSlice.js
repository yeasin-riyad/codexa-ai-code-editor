import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  projects: [],
  currentProject: null,
  loading: false,
  error: null,
};

const projectSlice = createSlice({
  name: "project",
  initialState,

  reducers: {
    setProjects: (state, action) => {
      state.projects = action.payload;
    },

    addProject: (state, action) => {
      state.projects.unshift(action.payload);
    },

    updateProject: (state, action) => {
      const index = state.projects.findIndex(
        (project) => project._id === action.payload._id
      );

      if (index !== -1) {
        state.projects[index] = action.payload;
      }
    },

    removeProject: (state, action) => {
      state.projects = state.projects.filter(
        (project) => project._id !== action.payload
      );

      if (state.currentProject?._id === action.payload) {
        state.currentProject = null;
      }
    },

    setCurrentProject: (state, action) => {
      state.currentProject = action.payload;
    },

    setProjectLoading: (state, action) => {
      state.loading = action.payload;
    },

    setProjectError: (state, action) => {
      state.error = action.payload;
    },

    clearProjectState: () => initialState,
  },
});

export const {
  setProjects,
  addProject,
  updateProject,
  removeProject,
  setCurrentProject,
  setProjectLoading,
  setProjectError,
  clearProjectState,
} = projectSlice.actions;

export default projectSlice.reducer;