
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  files: [],
  activeFile: null,
  loading: false,
  saving: false,
  error: null,
};

const fileSlice = createSlice({
  name: "file",
  initialState,

  reducers: {
    setFiles: (state, action) => {
      state.files = action.payload;
    },

    setActiveFile: (state, action) => {
      state.activeFile = action.payload;
    },

    updateActiveFileContent: (state, action) => {
      if (state.activeFile) {
        state.activeFile.content = action.payload;
        state.activeFile.isDirty = true;
      }
    },

    setFileLoading: (state, action) => {
      state.loading = action.payload;
    },

    setFileSaving: (state, action) => {
      state.saving = action.payload;
    },

    setFileError: (state, action) => {
      state.error = action.payload;
    },

    addFile: (state, action) => {
      const newFile = action.payload;
      const parentId = newFile.parentId || null;

      const insertFile = (items) => {
        if (parentId === null) {
          items.push(newFile);
          return true;
        }

        for (const item of items) {
          if (String(item._id) === String(parentId)) {
            item.children = item.children || [];
            item.children.push(newFile);
            return true;
          }

          if (item.children?.length && insertFile(item.children)) {
            return true;
          }
        }

        return false;
      };

      insertFile(state.files);
    },

    removeFile: (state, action) => {
      const fileId = String(action.payload);

      const removeFromTree = (items) => {
        for (let i = items.length - 1; i >= 0; i--) {
          if (String(items[i]._id) === fileId) {
            items.splice(i, 1);
            continue;
          }

          if (items[i].children) {
            removeFromTree(items[i].children);
          }
        }
      };

      removeFromTree(state.files);

      if (String(state.activeFile?._id) === fileId) {
        state.activeFile = null;
      }
    },

    updateFileInTree: (state, action) => {
      const updatedFile = action.payload;

      const updateInTree = (items) => {
        for (const item of items) {
          if (String(item._id) === String(updatedFile._id)) {
            Object.assign(item, updatedFile);
            return true;
          }

          if (item.children?.length && updateInTree(item.children)) {
            return true;
          }
        }

        return false;
      };

      updateInTree(state.files);
    },

    clearFiles: (state) => {
      state.files = [];
      state.activeFile = null;
      state.error = null;
    },
  },
});

export const {
  setFiles,
  setActiveFile,
  updateActiveFileContent,
  setFileLoading,
  setFileSaving,
  setFileError,
  addFile,
  removeFile,
  updateFileInTree,
  clearFiles,
} = fileSlice.actions;

export default fileSlice.reducer;