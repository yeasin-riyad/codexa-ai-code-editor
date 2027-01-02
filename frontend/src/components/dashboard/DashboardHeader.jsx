import { FaPlus } from "react-icons/fa";

const DashboardHeader = ({ userName, onCreateProject }) => {
  return (
    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#789E43]">
          Your workspace
        </p>

        <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
          Welcome back, {userName}
        </h1>

        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Ready to build something amazing today?
        </p>
      </div>

      <button
        onClick={onCreateProject}
        className="flex items-center justify-center gap-2 bg-[#183D32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#285545] dark:bg-[#C5F277] dark:text-[#183D32] dark:hover:bg-[#d4ff91]"
      >
        <FaPlus size={13} />
        New Project
      </button>
    </div>
  );
};

export default DashboardHeader;