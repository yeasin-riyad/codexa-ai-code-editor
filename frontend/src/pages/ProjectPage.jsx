
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { AnimatePresence, motion } from "motion/react";
import toast from "react-hot-toast";

import ActivityBar from "../components/ActivityBar";
import TopBar from "../components/TopBar";
import Explorer from "../components/Explorer";

import { getProjectById } from "../features/Project";

import { setCurrentProject } from "../redux/projectSlice";

import {
  setFiles,
  setFileLoading,
  setFileError,
  clearFiles,
} from "../redux/fileSlice";
import { getProjectFiles } from "../features/file";

const ProjectPage = () => {
  const { projectId } = useParams();
  const dispatch = useDispatch();

  const { currentProject } = useSelector(
    (state) => state.project
  );

  const { files, loading: fileLoading } = useSelector(
    (state) => state.file
  );

  const [showExplorer, setShowExplorer] = useState(true);
  const [showAiChat, setShowAiChat] = useState(false);
  const [showTerminal, setShowTerminal] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [projectLoading, setProjectLoading] = useState(true);

  // Fetch project details and file tree
  useEffect(() => {
    let isMounted = true;

    const fetchWorkspace = async () => {
      try {
        setProjectLoading(true);
        dispatch(clearFiles());

        const [projectResponse, filesResponse] = await Promise.all([
          getProjectById(projectId),
          getProjectFiles(projectId),
        ]);

        if (!isMounted) return;

        dispatch(setCurrentProject(projectResponse.project));
        dispatch(setFiles(filesResponse.fileTree || []));
      } catch (error) {
        if (!isMounted) return;

        const message =
          error.response?.data?.message ||
          "Failed to load project workspace.";

        toast.error(message);
      } finally {
        if (isMounted) {
          setProjectLoading(false);
        }
      }
    };

    if (projectId) {
      fetchWorkspace();
    }

    return () => {
      isMounted = false;
    };
  }, [projectId, dispatch]);

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#0D100E]">

      {/* Top navigation */}
      <TopBar
        showPreview={showPreview}
        setShowPreview={setShowPreview}
      />

      {/* Workspace */}
      <div className="flex min-h-0 flex-1 overflow-hidden">

        {/* Activity bar */}
        <ActivityBar
          showAiChat={showAiChat}
          showExplorer={showExplorer}
          showTerminal={showTerminal}
          setShowAiChat={setShowAiChat}
          setShowExplorer={setShowExplorer}
          setShowTerminal={setShowTerminal}
        />

        {/* Side panels */}
        <AnimatePresence initial={false} mode="sync">

          {showExplorer && (
            <motion.div
              key="explorer"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 260, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{
                duration: 0.25,
                ease: "easeInOut",
              }}
              className="h-full shrink-0 overflow-hidden"
            >
              <div className="h-full w-[260px]">
                <Explorer />
              </div>
            </motion.div>
          )}

          {showAiChat && (
            <motion.div
              key="ai-chat"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 340, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{
                duration: 0.25,
                ease: "easeInOut",
              }}
              className="h-full shrink-0 overflow-hidden"
            >
              <div className="h-full w-[340px]">
                {/* AI Chat */}
              </div>
            </motion.div>
          )}

        </AnimatePresence>

        {/* Main editor */}
        <main className="min-w-0 flex-1">
          {projectLoading ? (
            <div className="flex h-full items-center justify-center text-sm text-gray-500">
              Loading workspace...
            </div>
          ) : !currentProject ? (
            <div className="flex h-full items-center justify-center text-sm text-gray-500">
              Project not found.
            </div>
          ) : showPreview ? (
            <div className="h-full">
              {/* Preview */}
            </div>
          ) : (
            <div className="h-full">
              {/* Monaco Editor */}
            </div>
          )}
        </main>
      </div>

      {/* Terminal */}
      <AnimatePresence>
        {showTerminal && (
          <motion.div
            key="terminal"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 240, opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              duration: 0.25,
              ease: "easeInOut",
            }}
            className="shrink-0 overflow-hidden border-t border-white/[0.08] bg-[#111411]"
          >
            <div className="h-[240px]">
              {/* Terminal */}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default ProjectPage;
