
import { motion, AnimatePresence } from "motion/react";
import {
  FaFolder,
  FaStar,
  FaCrown,
} from "react-icons/fa";
import {
  FiZap,
  FiChevronRight,
  FiCode,
  FiCommand,
} from "react-icons/fi";

const Sidebar = ({ activeSession, setActiveSession }) => {
  const navigationItems = [
    {
      id: "projects",
      label: "Projects",
      icon: FaFolder,
      description: "Your workspace",
    },
    {
      id: "starred",
      label: "Starred",
      icon: FaStar,
      description: "Quick access",
    },
  ];

  return (
    <aside className="flex h-full w-full flex-col border-r border-gray-200 bg-white transition-colors duration-300 dark:border-white/[0.06] dark:bg-[#0B0B0B]">

      {/* Sidebar Header */}
      <div className="border-b border-gray-200 px-5 py-5 dark:border-white/[0.06]">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-white shadow-lg shadow-orange-500/20">
            <FiCode size={21} />
          </div>

          <div>
            <h2 className="text-sm font-bold tracking-tight text-gray-900 dark:text-white">
              Workspace
            </h2>
            <p className="mt-0.5 text-[11px] text-gray-500 dark:text-gray-500">
              Manage your projects
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 px-3 py-6">

        <div className="mb-3 flex items-center justify-between px-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400 dark:text-gray-600">
            Workspace
          </p>

          <FiCommand
            size={13}
            className="text-gray-400 dark:text-gray-600"
          />
        </div>

        <div className="space-y-1.5">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSession === item.id;

            return (
              <motion.button
                key={item.id}
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveSession(item.id)}
                className={`group relative flex w-full items-center gap-3 overflow-hidden rounded-xl px-3 py-3 text-left transition-all duration-200 ${
                  isActive
                    ? "bg-orange-50 text-orange-600 dark:bg-orange-500/[0.10] dark:text-orange-400"
                    : "text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-white/[0.04] dark:hover:text-white"
                }`}
              >
                {/* Active Indicator */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      layoutId="sidebar-active-indicator"
                      className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-orange-500"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    />
                  )}
                </AnimatePresence>

                {/* Icon */}
                <Icon
                  size={17}
                  className={`relative z-10 shrink-0 transition-colors ${
                    isActive
                      ? "text-orange-500"
                      : "text-gray-400 group-hover:text-gray-700 dark:text-gray-500 dark:group-hover:text-gray-300"
                  }`}
                />

                {/* Label */}
                <div className="relative z-10 min-w-0 flex-1">
                  <p className="text-[13px] font-semibold">
                    {item.label}
                  </p>
                  <p
                    className={`mt-0.5 text-[10px] ${
                      isActive
                        ? "text-orange-500/70 dark:text-orange-400/60"
                        : "text-gray-400 dark:text-gray-600"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                {/* Active Arrow */}
                {isActive && (
                  <FiChevronRight
                    size={15}
                    className="relative z-10 text-orange-500"
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Upgrade Section */}
        <div className="mt-10 px-1">
          <p className="mb-3 px-2 text-[10px] font-bold uppercase tracking-[0.18em] text-gray-400 dark:text-gray-600">
            Membership
          </p>

          <div className="relative overflow-hidden rounded-2xl border border-orange-200 bg-gradient-to-br from-orange-50 to-amber-50 p-4 dark:border-orange-500/15 dark:from-[#1C130D] dark:to-[#17110D]">

            {/* Decorative Glow */}
            <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-orange-400/10 blur-2xl" />

            <div className="relative">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl border border-orange-200 bg-white text-orange-500 dark:border-orange-500/20 dark:bg-orange-500/10">
                <FaCrown size={15} />
              </div>

              <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                Upgrade Plan
              </h3>

              <p className="mt-1.5 text-[11px] leading-relaxed text-gray-500 dark:text-gray-400">
                Unlock more AI credits and build without limits.
              </p>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-orange-500 px-3 py-2.5 text-xs font-bold text-white shadow-md shadow-orange-500/10 transition-colors hover:bg-orange-600"
              >
                <FiZap size={14} />
                Upgrade Now
                <FiChevronRight size={13} />
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar Footer */}
      <div className="border-t border-gray-200 px-5 py-4 dark:border-white/[0.06]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold text-gray-700 dark:text-gray-300">
              CodexaAI
            </p>
            <p className="mt-0.5 text-[10px] text-gray-400 dark:text-gray-600">
              AI-powered development
            </p>
          </div>

          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gray-100 text-gray-500 dark:bg-white/[0.05] dark:text-gray-400">
            <FiCode size={14} />
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
