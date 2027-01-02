import { FiLoader } from "react-icons/fi";
import { FaFolder, FaPlus } from "react-icons/fa";
import ProjectCard from "../ProjectCard";

const ProjectSection = ({
  projects,
  activeSession,
  loading,
  error,
  onRetry,
  onOpenProject,
  onToggleStar,
  onDeleteProject,
  onCreateProject,
}) => {
  const isStarred = activeSession === "starred";

  return (
    <section className="mt-12">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">
            {isStarred ? "Starred Projects" : "Recent Projects"}
          </h2>

          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {isStarred
              ? "Your favorite development projects."
              : "Manage and continue your recent work."}
          </p>
        </div>

        <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
          {projects.length} Projects
        </span>
      </div>

      {loading ? (
        <div className="flex min-h-[250px] items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <FiLoader
              size={28}
              className="animate-spin text-[#789E43]"
            />

            <p className="text-sm text-gray-500">
              Loading projects...
            </p>
          </div>
        </div>
      ) : error ? (
        <div className="flex min-h-[250px] flex-col items-center justify-center border border-red-200 bg-red-50 p-6 text-center dark:border-red-900 dark:bg-red-950/20">
          <p className="text-sm text-red-600 dark:text-red-400">
            {error}
          </p>

          <button
            onClick={onRetry}
            className="mt-4 text-sm font-semibold text-[#789E43] underline"
          >
            Try again
          </button>
        </div>
      ) : projects.length === 0 ? (
        <div className="flex min-h-[320px] flex-col items-center justify-center border border-dashed border-[#183D32]/20 px-6 text-center dark:border-white/15">
          <div className="mb-5 flex h-16 w-16 items-center justify-center bg-[#183D32]/5 text-[#789E43] dark:bg-white/5">
            <FaFolder size={25} />
          </div>

          <h3 className="text-lg font-bold">
            {isStarred ? "No Starred Projects" : "No Projects Yet"}
          </h3>

          <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500 dark:text-gray-400">
            {isStarred
              ? "Star a project to see it here."
              : "Create your first project and start building something amazing!"}
          </p>

          {!isStarred && (
            <button
              onClick={onCreateProject}
              className="mt-6 flex items-center gap-2 bg-[#183D32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#285545] dark:bg-[#C5F277] dark:text-[#183D32]"
            >
              <FaPlus size={12} />
              Create Your First Project
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {projects.map((project) => (
            <ProjectCard
              key={project._id}
              project={project}
              onOpen={onOpenProject}
              onToggleStar={onToggleStar}
              onDelete={onDeleteProject}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default ProjectSection;