import { useSelector } from "react-redux";
import { motion } from "motion/react";
import { useState } from "react";

import {
  FaCode,
  FaEye,
  FaChevronDown,
  FaCircle,
} from "react-icons/fa";

import {
  FiCommand,
 
  FiSettings,
  FiMoreHorizontal,
} from "react-icons/fi";

const TopBar = ({showPreview,setShowPreview}) => {
  const { currentProject } = useSelector((state) => state.project);


  const handleTogglePreview = () => {
    setShowPreview((prev) => !prev);
  };

  return (
    <header className="sticky top-0 z-50 flex h-[64px] w-full items-center justify-between border-b border-white/[0.07] bg-[#111411] px-4 text-white sm:px-6">

      {/* Left Section */}
      <div className="flex min-w-0 items-center gap-4 sm:gap-6">

        {/* Logo */}
        <div className="flex shrink-0 items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#C5F277] text-[#183D32]">
            <FiCommand size={20} />
          </div>

          <span className="hidden text-lg font-black tracking-tight sm:block">
            codexa<span className="text-[#C5F277]">.ai</span>
          </span>
        </div>

        {/* Divider */}
        <div className="hidden h-7 w-px bg-white/10 sm:block" />

        {/* Project Information */}
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-[#C5F277]">
            <FaCode size={14} />
          </div>

          <div className="min-w-0">
            <h2 className="truncate text-sm font-semibold text-gray-200">
              {currentProject?.name || "Untitled Project"}
            </h2>

            <p className="mt-0.5 hidden text-[10px] font-medium uppercase tracking-wider text-gray-500 sm:block">
              Development Workspace
            </p>
          </div>

          <FaChevronDown
            size={10}
            className="ml-1 shrink-0 text-gray-500"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">

        {/* Editor / Preview Toggle */}
        <div className="flex items-center rounded-lg border border-white/[0.08] bg-[#191D19] p-1">

          <motion.button
            type="button"
            whileHover={{ backgroundColor: "rgba(255,255,255,0.06)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowPreview(false)}
            title="Show Editor"
            className={`relative flex items-center gap-2 rounded-md px-3 py-2 text-xs font-semibold transition-colors ${
              !showPreview
                ? "text-[#C5F277]"
                : "text-gray-500 hover:text-gray-300"
            }`}
          >
            {!showPreview && (
              <motion.div
                layoutId="topbar-active-tab"
                className="absolute inset-0 rounded-md bg-[#C5F277]/10"
                transition={{
                  type: "spring",
                  stiffness: 350,
                  damping: 30,
                }}
              />
            )}

            <FaCode size={13} className="relative z-10" />

            <span className="relative z-10 hidden sm:block">
              Editor
            </span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ backgroundColor: "rgba(255,255,255,0.06)" }}
            whileTap={{ scale: 0.95 }}
            onClick={handleTogglePreview}
            title="Show Preview"
            className={`relative flex items-center gap-2 rounded-md px-3 py-2 text-xs font-semibold transition-colors ${
              showPreview
                ? "text-[#C5F277]"
                : "text-gray-500 hover:text-gray-300"
            }`}
          >
            {showPreview && (
              <motion.div
                layoutId="topbar-active-tab"
                className="absolute inset-0 rounded-md bg-[#C5F277]/10"
                transition={{
                  type: "spring",
                  stiffness: 350,
                  damping: 30,
                }}
              />
            )}

            <FaEye size={13} className="relative z-10" />

            <span className="relative z-10 hidden sm:block">
              Preview
            </span>
          </motion.button>
        </div>

        {/* Project Status */}
        <div className="hidden items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.03] px-3 py-2 md:flex">
          <FaCircle size={7} className="text-[#C5F277]" />

          <span className="text-[11px] font-medium text-gray-400">
            Workspace Ready
          </span>
        </div>

        {/* Settings */}
        <motion.button
          type="button"
          whileHover={{ rotate: 45 }}
          whileTap={{ scale: 0.9 }}
          title="Settings"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-white/[0.06] hover:text-white"
        >
          <FiSettings size={17} />
        </motion.button>

        {/* More Options */}
        <button
          type="button"
          title="More options"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-white/[0.06] hover:text-white"
        >
          <FiMoreHorizontal size={19} />
        </button>
      </div>
    </header>
  );
};

export default TopBar;