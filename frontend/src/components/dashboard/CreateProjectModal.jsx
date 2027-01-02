import { FaPlus } from "react-icons/fa";
import { FiLoader, FiX } from "react-icons/fi";

const CreateProjectModal = ({
  open,
  onClose,
  onSubmit,
  projectName,
  setProjectName,
  projectDescription,
  setProjectDescription,
  creating,
  error,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-6 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !creating) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-lg border border-[#183D32]/10 bg-[#FBFAF5] p-6 shadow-2xl dark:border-white/10 dark:bg-[#181D19] sm:p-8">
        <div className="mb-7 flex items-start justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#789E43]">
              Workspace
            </p>

            <h2 className="mt-2 text-2xl font-black text-[#183D32] dark:text-white">
              Create New Project
            </h2>

            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Give your next idea a place to grow.
            </p>
          </div>

          <button
            type="button"
            disabled={creating}
            onClick={onClose}
            className="p-2 text-gray-500 transition hover:bg-gray-200 disabled:opacity-50 dark:hover:bg-white/10"
          >
            <FiX size={20} />
          </button>
        </div>

        <form onSubmit={onSubmit}>
          <label className="mb-2 block text-sm font-semibold text-[#183D32] dark:text-gray-200">
            Project Name
          </label>

          <input
            type="text"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            placeholder="e.g. AI Code Editor"
            maxLength={100}
            required
            autoFocus
            className="mb-5 w-full border border-[#183D32]/15 bg-white px-4 py-3 text-sm text-[#183D32] outline-none transition placeholder:text-gray-400 focus:border-[#789E43] dark:border-white/10 dark:bg-[#101310] dark:text-white"
          />

          <label className="mb-2 block text-sm font-semibold text-[#183D32] dark:text-gray-200">
            Description{" "}
            <span className="font-normal text-gray-400">
              (Optional)
            </span>
          </label>

          <textarea
            value={projectDescription}
            onChange={(e) => setProjectDescription(e.target.value)}
            placeholder="Describe what you want to build..."
            rows={4}
            maxLength={500}
            className="w-full resize-none border border-[#183D32]/15 bg-white px-4 py-3 text-sm text-[#183D32] outline-none transition placeholder:text-gray-400 focus:border-[#789E43] dark:border-white/10 dark:bg-[#101310] dark:text-white"
          />

          {error && (
            <p className="mt-3 text-sm text-red-500">
              {error}
            </p>
          )}

          <div className="mt-7 flex justify-end gap-3">
            <button
              type="button"
              disabled={creating}
              onClick={onClose}
              className="border border-[#183D32]/15 px-5 py-3 text-sm font-semibold text-[#183D32] transition hover:bg-gray-100 disabled:opacity-50 dark:border-white/10 dark:text-white dark:hover:bg-white/5"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={creating || !projectName.trim()}
              className="flex items-center gap-2 bg-[#183D32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#285545] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#C5F277] dark:text-[#183D32]"
            >
              {creating ? (
                <>
                  <FiLoader className="animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <FaPlus size={12} />
                  Create Project
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateProjectModal;