
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  ChevronRight,
  Folder,
  FolderOpen,
  FilePlus2,
  FolderPlus,
  RefreshCw,
  ChevronsDownUp,
} from "lucide-react";
import toast from "react-hot-toast";

import FolderItem from "./Folder";
import {
  getProjectFiles,
  createRootFolder,
  createFolder,
  createFile,
} from "../features/File";
import { setFiles, setFileLoading } from "../redux/fileSlice";

const Explorer = () => {
  const dispatch = useDispatch();

  const { currentProject } = useSelector(
    (state) => state.project
  );

  const { files = [], loading } = useSelector(
    (state) => state.file || {}
  );

  const [expanded, setExpanded] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Fetch latest project files
  const refreshExplorer = async () => {
    if (!currentProject?._id) return;

    try {
      setRefreshing(true);

      const response = await getProjectFiles(currentProject._id);

      dispatch(setFiles(response.fileTree || []));

    //   toast.success("Explorer refreshed");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to refresh explorer"
      );
    } finally {
      setRefreshing(false);
    }
  };

  // Create a folder at project root
  const handleCreateRootFolder = async () => {
    if (!currentProject?._id) return;

    const name = window.prompt("Enter folder name:");

    if (!name?.trim()) return;

    try {
      await createRootFolder(currentProject._id, name.trim());

      await refreshExplorer();

      setExpanded(true);

    //   toast.success("Folder created successfully");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to create folder"
      );
    }
  };

  // Create a file at project root
  const handleCreateRootFile = async () => {
    if (!currentProject?._id) return;

    const name = window.prompt("Enter file name (e.g. App.jsx):");

    if (!name?.trim()) return;

    try {
      await createFile({
        projectId: currentProject._id,
        parentId: null,
        name: name.trim(),
        content: "",
      });

      await refreshExplorer();

      setExpanded(true);

    //   toast.success("File created successfully");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to create file"
      );
    }
  };

  // Create file/folder inside an existing folder
  const handleCreateInsideFolder = async (type, folder) => {
    if (!currentProject?._id) return;

    const isFolder = type === "folder";

    const name = window.prompt(
      isFolder
        ? "Enter new folder name:"
        : "Enter file name (e.g. App.jsx):"
    );

    if (!name?.trim()) return;

    try {
      if (isFolder) {
  await createFolder({
    projectId: currentProject._id,
    parentId: folder._id,
    name: name.trim(),
  });
} else {
        await createFile({
          projectId: currentProject._id,
          parentId: folder._id,
          name: name.trim(),
          content: "",
        });
      }

      await refreshExplorer();

    //   toast.success(
    //     isFolder ? "Folder created successfully" : "File created successfully"
    //   );
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Creation failed"
      );
    }
  };

  if (!currentProject) {
    return (
      <div className="p-4 text-sm text-gray-500">
        No project selected
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-[#111111] text-white">

      {/* Explorer Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06]">
        <h2 className="text-xs font-semibold tracking-wider text-gray-400 uppercase">
          Explorer
        </h2>

        <div className="flex items-center gap-1">

          {/* New File */}
          <button
            onClick={handleCreateRootFile}
            title="New File"
            className="p-1.5 rounded hover:bg-white/[0.08] text-gray-400 hover:text-white transition"
          >
            <FilePlus2 size={16} />
          </button>

          {/* New Folder */}
          <button
            onClick={handleCreateRootFolder}
            title="New Folder"
            className="p-1.5 rounded hover:bg-white/[0.08] text-gray-400 hover:text-white transition"
          >
            <FolderPlus size={16} />
          </button>

          {/* Refresh */}
          <button
            onClick={refreshExplorer}
            disabled={refreshing}
            title="Refresh Explorer"
            className="p-1.5 rounded hover:bg-white/[0.08] text-gray-400 hover:text-white transition disabled:opacity-50"
          >
            <RefreshCw
              size={15}
              className={refreshing ? "animate-spin" : ""}
            />
          </button>

          {/* Collapse All */}
          <button
            onClick={() => setExpanded(false)}
            title="Collapse Folders"
            className="p-1.5 rounded hover:bg-white/[0.08] text-gray-400 hover:text-white transition"
          >
            <ChevronsDownUp size={16} />
          </button>
        </div>
      </div>

      {/* Project Root */}
      <div className="flex-1 overflow-y-auto py-2">

        <div className="group flex items-center gap-2 px-3 py-2 hover:bg-white/[0.05]">

          <div
            onClick={() => setExpanded((prev) => !prev)}
            className="flex flex-1 items-center gap-2 min-w-0 cursor-pointer"
          >
            <ChevronRight
              size={14}
              className={`shrink-0 text-gray-500 transition-transform ${
                expanded ? "rotate-90" : ""
              }`}
            />

            {expanded ? (
              <FolderOpen size={16} className="shrink-0 text-orange-400" />
            ) : (
              <Folder size={16} className="shrink-0 text-orange-400" />
            )}

            <span className="text-sm font-semibold text-gray-200 truncate">
              {currentProject.name}
            </span>
          </div>

          {/* Root folder actions */}
          <div className="hidden group-hover:flex items-center gap-1">
            <button
              onClick={handleCreateRootFile}
              title="New File"
              className="p-1 text-gray-400 hover:text-white"
            >
              <FilePlus2 size={14} />
            </button>

            <button
              onClick={handleCreateRootFolder}
              title="New Folder"
              className="p-1 text-gray-400 hover:text-white"
            >
              <FolderPlus size={14} />
            </button>
          </div>
        </div>

        {/* Root Children */}
        {expanded && (
          <div>
            {loading ? (
              <p className="px-8 py-3 text-xs text-gray-500">
                Loading files...
              </p>
            ) : files.length === 0 ? (
              <p className="px-8 py-3 text-xs text-gray-600">
                No files yet
              </p>
            ) : (
              files.map((item) => (
                <FolderItem
                  key={item._id}
                  item={item}
                  depth={1}
                  onCreate={handleCreateInsideFolder}
                />
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Explorer;
