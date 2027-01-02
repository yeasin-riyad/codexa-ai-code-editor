
import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Files,
  Bot,
  SquareTerminal,
} from "lucide-react";

function ActivityIcon({ icon: Icon, label, active, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative flex justify-center"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.button
        onClick={onClick}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        transition={{ duration: 0.15 }}
        className={`relative flex h-12 w-12 items-center justify-center transition-colors ${
          active
            ? "text-white"
            : "text-gray-500 hover:text-gray-200"
        }`}
        title={label}
      >
        {/* Active indicator */}
        <AnimatePresence>
          {active && (
            <motion.div
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 1 }}
              exit={{ scaleY: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 top-2 h-8 w-[3px] origin-center rounded-r-full bg-orange-500"
            />
          )}
        </AnimatePresence>

        {/* Active background */}
        <AnimatePresence>
          {active && (
            <motion.div
              layoutId="activity-active-background"
              className="absolute inset-1 rounded-lg bg-white/[0.07]"
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 30,
              }}
            />
          )}
        </AnimatePresence>

        <Icon
          size={22}
          strokeWidth={active ? 2.2 : 1.8}
          className="relative z-10"
        />

        {/* Hover tooltip */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, x: -5, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -5, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="pointer-events-none absolute left-[58px] z-50 whitespace-nowrap rounded-md border border-white/10 bg-[#202320] px-3 py-2 text-xs font-medium text-white shadow-xl"
            >
              {label}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}

const ActivityBar = ({
  showAiChat,
  showExplorer,
  showTerminal,
  setShowAiChat,
  setShowExplorer,
  setShowTerminal,
}) => {
  return (
    <div className="flex h-full w-[60px] shrink-0 flex-col items-center border-r border-white/[0.07] bg-[#111411] py-3">
      {/* Main activities */}
      <div className="flex flex-col items-center gap-2">
        <ActivityIcon
          icon={Files}
          label="Explorer"
          active={showExplorer}
          onClick={() => setShowExplorer((v) => !v)}
        />

        <ActivityIcon
          icon={Bot}
          label="AI Chat"
          active={showAiChat}
          onClick={() => setShowAiChat((v) => !v)}
        />
      </div>

      {/* Bottom activities */}
      <div className="mt-auto flex flex-col items-center">
        <div className="mb-3 h-px w-8 bg-white/[0.08]" />

        <ActivityIcon
          icon={SquareTerminal}
          label="Terminal"
          active={showTerminal}
          onClick={() => setShowTerminal((v) => !v)}
        />
      </div>
    </div>
  );
};

export default ActivityBar;
