
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import toast from "react-hot-toast";

import {
  FiCode,
  FiStar,
  FiMoreVertical,
  FiTrash2,
  FiClock,
  FiFolder,
  FiExternalLink,
  FiX,
  FiAlertTriangle,
} from "react-icons/fi";

const ProjectCard = ({
  project,
  onOpen,
  onToggleStar,
  onDelete,
}) => {
  const [showMenu, setShowMenu] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const {
    _id,
    name = "Untitled Project",
    description = "No description available.",
    starred = false,
    updatedAt,
  } = project || {};

  const formatDate = (date) => {
    if (!date) return "Recently";

    const updated = new Date(date);

    if (Number.isNaN(updated.getTime())) return "Recently";

    const diff = Date.now() - updated.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;

    return updated.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const handleOpen = () => {
    setShowMenu(false);
    onOpen?.(project);
  };

  const handleStar = (e) => {
    e.stopPropagation();
    onToggleStar?.(_id);
  };

  const handleDeleteClick = (e) => {
    e.stopPropagation();
    setShowMenu(false);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = async () => {
    try {
      setDeleting(true);

      // Parent handler should return true on success.
      const result = await onDelete?.(_id);

      if (result === false || result == null) {
        throw new Error("Unable to delete project.");
      }

      setShowDeleteModal(false);
      toast.success("Project deleted successfully!");
    } catch (error) {
      toast.error(
        error?.message || "Failed to delete project."
      );
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
        onClick={handleOpen}
        className="group relative flex h-full min-h-[210px] cursor-pointer flex-col overflow-visible rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-colors hover:border-orange-400 hover:shadow-lg dark:border-white/10 dark:bg-[#151515] dark:hover:border-orange-500/50 dark:hover:bg-[#191919]"
      >
        {/* Top section */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10 text-orange-500 transition-transform duration-300 group-hover:scale-110">
            <FiCode size={22} />
          </div>

          <div className="flex items-center gap-1">
            {/* Star button */}
            <button
              type="button"
              onClick={handleStar}
              title={starred ? "Remove from starred" : "Add to starred"}
              aria-label={starred ? "Unstar project" : "Star project"}
              className={`flex h-9 w-9 items-center justify-center rounded-lg transition-all hover:bg-gray-100 dark:hover:bg-white/10 ${
                starred
                  ? "text-amber-500"
                  : "text-gray-400 hover:text-amber-500"
              }`}
            >
              <FiStar
                size={17}
                className={starred ? "fill-current" : ""}
              />
            </button>

            {/* More options */}
            <div className="relative">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowMenu((prev) => !prev);
                }}
                aria-label="Project options"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <FiMoreVertical size={18} />
              </button>

              <AnimatePresence>
                {showMenu && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -5 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -5 }}
                    onClick={(e) => e.stopPropagation()}
                    className="absolute right-0 top-10 z-30 w-40 overflow-hidden rounded-lg border border-gray-200 bg-white p-1 shadow-xl dark:border-white/10 dark:bg-[#222222]"
                  >
                    <button
                      type="button"
                      onClick={handleOpen}
                      className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-white/10"
                    >
                      <FiExternalLink size={15} />
                      Open project
                    </button>

                    <button
                      type="button"
                      onClick={handleDeleteClick}
                      className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-red-500 hover:bg-red-500/10"
                    >
                      <FiTrash2 size={15} />
                      Delete project
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Project information */}
        <div className="mt-5 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate text-base font-semibold text-gray-900 transition-colors group-hover:text-orange-500 dark:text-white">
              {name}
            </h3>

            {starred && (
              <span className="shrink-0 rounded-md bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-500">
                Starred
              </span>
            )}
          </div>

          <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-gray-500 dark:text-gray-400">
            {description}
          </p>
        </div>

        {/* Bottom section */}
        <div className="mt-5 flex items-center justify-between gap-2 border-t border-gray-100 pt-4 dark:border-white/[0.07]">
          <div className="flex min-w-0 items-center gap-2 text-xs text-gray-400">
            <FiClock size={14} className="shrink-0" />
            <span className="truncate">
              Updated {formatDate(updatedAt)}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1 text-xs font-medium text-gray-400 transition-colors group-hover:text-orange-500">
            <FiFolder size={14} />
            <span>Project</span>
          </div>
        </div>
      </motion.div>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {showDeleteModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => !deleting && setShowDeleteModal(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-[#181818]"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-red-500">
                  <FiAlertTriangle size={24} />
                </div>

                <button
                  type="button"
                  disabled={deleting}
                  onClick={() => setShowDeleteModal(false)}
                  className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  <FiX size={20} />
                </button>
              </div>

              {/* Modal Content */}
              <div className="mt-5">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Delete Project?
                </h2>

                <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
                  Are you sure you want to delete{" "}
                  <span className="font-semibold text-gray-800 dark:text-white">
                    "{name}"
                  </span>
                  ? This action cannot be undone.
                </p>
              </div>

              {/* Modal Actions */}
              <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  disabled={deleting}
                  onClick={() => setShowDeleteModal(false)}
                  className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 disabled:opacity-50 dark:border-white/10 dark:text-gray-300 dark:hover:bg-white/5"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  disabled={deleting}
                  onClick={handleConfirmDelete}
                  className="flex items-center justify-center gap-2 rounded-lg bg-red-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {deleting ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Deleting...
                    </>
                  ) : (
                    <>
                      <FiTrash2 size={16} />
                      Delete Project
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ProjectCard;
