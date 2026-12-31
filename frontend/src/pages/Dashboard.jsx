
import { useCallback, useEffect, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import {
  FiArrowUpRight,
  FiCode,
  FiCommand,
  FiCpu,
  FiLayers,
  FiLoader,
  FiMove,
  FiShield,
  FiX,
} from "react-icons/fi";
import { FaFolder, FaPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { toggleStar, deleteProject } from "../features/Project.js";
import {
  updateProject,
  removeProject,
} from "../redux/projectSlice.js";

import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../../utils/firebase.js";

import { login } from "../features/Login";

import {
  createProject,
  getProjects,
} from "../features/Project.js";

import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "../redux/userSlice.js";
import {
  setProjects,
  addProject,
} from "../redux/projectSlice.js";

import Navbar from "../components/Navbar.jsx";
import Sidebar from "../components/Sidebar.jsx";
import ProjectCard from "../components/ProjectCard.jsx";

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { userData } = useSelector((state) => state.user);
  const { projects } = useSelector(
    (state) => state.project
  );

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const [activeSession, setActiveSession] = useState("projects");

  const [loadingProjects, setLoadingProjects] = useState(false);
  const [projectError, setProjectError] = useState("");

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [creatingProject, setCreatingProject] = useState(false);

  const [projectName, setProjectName] = useState("");
  const [projectDescription, setProjectDescription] = useState("");

  // Google Login
  const googleLogin = async () => {
    if (isLoading) return;

    try {
      setIsLoading(true);
      setError("");

      const result = await signInWithPopup(auth, googleProvider);
      const token = await result.user.getIdToken();

      const data = await login(token);

      if (!data?.success) {
        throw new Error(data?.message || "Login failed.");
      }

      dispatch(setUserData(data));
    } catch (error) {
      console.error("Login Failed:", error);

      setError(
        error?.response?.data?.message ||
          error?.message ||
          "Unable to sign in. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch all projects
const fetchAllProjects = useCallback(async () => {
  try {
    setLoadingProjects(true);
    setProjectError("");

    const response = await getProjects();

    if (!response?.success) {
      throw new Error(
        response?.message || "Failed to fetch projects."
      );
    }

    dispatch(setProjects(response.projects || []));
  } catch (error) {
    console.error("Fetch Projects Error:", error);

    setProjectError(
      error?.message || "Unable to load projects."
    );
  } finally {
    setLoadingProjects(false);
  }
}, [dispatch]);



  // Fetch projects when active session changes
useEffect(() => {
  if (userData) {
    fetchAllProjects();
  }
}, [userData, fetchAllProjects]);;

  // Create new project
  const handleCreateProject = async (e) => {
    e.preventDefault();

    if (!projectName.trim()) {
      setProjectError("Project name is required.");
      return;
    }

    try {
      setCreatingProject(true);
      setProjectError("");

      const response = await createProject({
        name: projectName.trim(),
        description: projectDescription.trim(),
      });

      if (!response?.success) {
        throw new Error(
          response?.message || "Unable to create project."
        );
      }

      const newProject = response.project;

      // Update Redux store
      dispatch(addProject(newProject));

      // Reset form and close modal
      setProjectName("");
      setProjectDescription("");
      setShowCreateModal(false);
      setActiveSession("projects");
    } catch (error) {
      console.error("Create Project Error:", error);

      setProjectError(
        error?.response?.data?.message ||
          error?.message ||
          "Failed to create project."
      );
    } finally {
      setCreatingProject(false);
    }
  };

  // Open project
const handleOpenProject = (project) => {
  navigate(`/project/${project._id}`);
};

// Toggle project star
const handleToggleStar = async (projectId) => {
  try {
    const response = await toggleStar(projectId);

    if (!response?.success) {
      throw new Error(
        response?.message || "Failed to update star."
      );
    }

    dispatch(updateProject(response.project));

  } catch (error) {
    console.error("Toggle Star Error:", error);

    setProjectError(
      error.message || "Unable to update project."
    );
  }
};

// Delete project
const handleDeleteProject = async (projectId) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this project?"
  );

  if (!confirmed) return;

  try {
    const response = await deleteProject(projectId);

    if (!response?.success) {
      throw new Error(response?.message || "Failed to delete project.");
    }

    dispatch(removeProject(projectId));
  } catch (error) {
    console.error("Delete Project Error:", error);
    setProjectError(error.message || "Unable to delete project.");
  }
};
  // Select correct project collection
const starredProjects = projects.filter(
  (project) => project.starred === true
);

const displayedProjects =
  activeSession === "starred"
    ? starredProjects
    : projects;

  // User information
  const userName =
    userData?.user?.name ||
    userData?.user?.displayName ||
    userData?.name ||
    userData?.displayName ||
    "Developer";

  // Login screen
  if (!userData) {
    return (
      <main className="min-h-screen bg-[#F4F1E8] text-[#183D32]">
        <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 md:px-12">
          <a href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center bg-[#183D32] text-[#C5F277]">
              <FiCommand size={21} />
            </div>

            <span className="text-xl font-black tracking-tight">
              codexa<span className="font-normal">.ai</span>
            </span>
          </a>

          <div className="hidden items-center gap-8 text-xs font-semibold uppercase tracking-[0.15em] text-[#66756D] md:flex">
            <span>Intelligence</span>
            <span>Creation</span>
            <span>Development</span>
          </div>
        </nav>

        <section className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 pb-16 pt-10 md:px-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:py-20">
          <div>
            <div className="mb-8 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#789E43]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#66756D]">
                An intelligent space for makers
              </span>
            </div>

            <h1 className="max-w-3xl text-[clamp(3.5rem,7vw,6.8rem)] font-black leading-[0.91] tracking-[-0.075em]">
              Ideas
              <br />
              deserve
              <br />
              <span className="relative inline-block">
                better
                <span className="absolute -bottom-1 left-0 -z-0 h-3 w-full bg-[#C5F277]" />
              </span>
              <br />
              execution.
            </h1>

            <p className="mt-9 max-w-lg text-base leading-8 text-[#68766C] md:text-lg">
              A focused workspace where artificial intelligence meets
              the art of software development. Think through problems,
              shape your ideas, and create something meaningful.
            </p>

            <div className="mt-14 grid max-w-xl grid-cols-2 gap-px border border-[#183D32]/15 bg-[#183D32]/15">
              <div className="bg-[#F4F1E8] p-5">
                <FiCpu size={22} className="mb-5 text-[#789E43]" />
                <h3 className="font-bold">AI Assistance</h3>
                <p className="mt-2 text-xs leading-5 text-[#778078]">
                  A second mind for complex coding challenges.
                </p>
              </div>

              <div className="bg-[#F4F1E8] p-5">
                <FiCode size={22} className="mb-5 text-[#789E43]" />
                <h3 className="font-bold">Code Creation</h3>
                <p className="mt-2 text-xs leading-5 text-[#778078]">
                  From a blank page to a working solution.
                </p>
              </div>

              <div className="bg-[#F4F1E8] p-5">
                <FiLayers size={22} className="mb-5 text-[#789E43]" />
                <h3 className="font-bold">Project Space</h3>
                <p className="mt-2 text-xs leading-5 text-[#778078]">
                  Keep your development organized.
                </p>
              </div>

              <div className="bg-[#F4F1E8] p-5">
                <FiMove size={22} className="mb-5 text-[#789E43]" />
                <h3 className="font-bold">Your Workflow</h3>
                <p className="mt-2 text-xs leading-5 text-[#778078]">
                  Build at your own pace, your own way.
                </p>
              </div>
            </div>

            <div className="mt-9 flex items-center gap-3 text-xs font-medium text-[#778078]">
              <FiShield className="text-[#789E43]" size={16} />
              Secure access. Your workspace starts here.
            </div>
          </div>

          <div className="relative">
            <div className="absolute -right-2 -top-12 hidden select-none text-[130px] font-black leading-none tracking-tighter text-[#183D32]/[0.045] md:block">
              01
            </div>

            <div className="relative border border-[#183D32]/15 bg-[#FBFAF5] shadow-[12px_12px_0px_#183D32]">
              <div className="flex items-center justify-between border-b border-[#183D32]/15 px-7 py-5">
                <span className="text-xs font-bold uppercase tracking-[0.18em]">
                  Member Access
                </span>

                <span className="bg-[#C5F277] px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
                  Welcome
                </span>
              </div>

              <div className="px-7 py-10 sm:px-10 sm:py-14">
                <div className="mb-9 flex h-14 w-14 items-center justify-center bg-[#183D32] text-[#C5F277]">
                  <FiCommand size={27} />
                </div>

                <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#789E43]">
                  Your next chapter
                </p>

                <h2 className="max-w-sm text-4xl font-black leading-[1.05] tracking-[-0.055em] sm:text-5xl">
                  Make room for great ideas.
                </h2>

                <p className="mt-5 max-w-sm text-sm leading-7 text-[#778078]">
                  Sign in to enter your workspace and pick up where your
                  creativity left off.
                </p>

                {error && (
                  <div
                    role="alert"
                    className="mt-7 border border-red-300 bg-red-50 p-3 text-sm text-red-700"
                  >
                    {error}
                  </div>
                )}

                <button
                  onClick={googleLogin}
                  disabled={isLoading}
                  className="group mt-9 flex w-full items-center justify-between border border-[#183D32] bg-[#183D32] px-5 py-4 text-white transition duration-300 hover:bg-[#285545] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span className="flex items-center gap-3 text-sm font-semibold">
                    <FcGoogle size={22} />
                    {isLoading ? "Connecting..." : "Continue with Google"}
                  </span>

                  {isLoading ? (
                    <FiLoader className="animate-spin" size={20} />
                  ) : (
                    <FiArrowUpRight
                      size={20}
                      className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  )}
                </button>

                <div className="my-8 flex items-center gap-4">
                  <div className="h-px flex-1 bg-[#183D32]/15" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#9A9F95]">
                    Simple. Secure. Yours.
                  </span>
                  <div className="h-px flex-1 bg-[#183D32]/15" />
                </div>

                <div className="flex gap-3">
                  <FiShield className="mt-0.5 shrink-0 text-[#789E43]" />
                  <p className="text-xs leading-6 text-[#8A9289]">
                    Your account is protected with Firebase Authentication.
                    Your credentials remain secure.
                  </p>
                </div>

                <p className="mt-9 text-center text-xs text-[#9A9F95]">
                  By continuing, you agree to our{" "}
                  <a
                    href="/terms"
                    className="font-semibold text-[#183D32] underline underline-offset-4"
                  >
                    Terms
                  </a>{" "}
                  and{" "}
                  <a
                    href="/privacy"
                    className="font-semibold text-[#183D32] underline underline-offset-4"
                  >
                    Privacy Policy
                  </a>
                  .
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-[#183D32]/15 px-7 py-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#8A9289]">
                  CODEXA AI
                </span>

                <span className="text-[10px] font-semibold text-[#789E43]">
                  BUILT FOR THINKERS.
                </span>
              </div>
            </div>

            <p className="mt-8 text-center text-[10px] font-medium uppercase tracking-[0.2em] text-[#9A9F95]">
              © {new Date().getFullYear()} CodexaAI — Independent thinking,
              intelligent building.
            </p>
          </div>
        </section>
      </main>
    );
  }

  // Authenticated Dashboard
  return (
    <div className="min-h-screen bg-[#F7F7F2] text-[#183D32] dark:bg-[#101310] dark:text-[#E7EDE5]">
      <Navbar />

      <div className="flex min-h-[calc(100vh-72px)]">
        {/* Sidebar */}
        <aside className="hidden w-[250px] shrink-0 border-r border-[#183D32]/10 dark:border-white/10 md:block">
          <Sidebar
            activeSession={activeSession}
            setActiveSession={setActiveSession}
          />
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1 px-5 py-8 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-[1400px]">
            {/* Dashboard Header */}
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
                onClick={() => {
                  setProjectError("");
                  setShowCreateModal(true);
                }}
                className="flex items-center justify-center gap-2 bg-[#183D32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#285545] dark:bg-[#C5F277] dark:text-[#183D32] dark:hover:bg-[#d4ff91]"
              >
                <FaPlus size={13} />
                New Project
              </button>
            </div>

            {/* Project Section */}
            <section className="mt-12">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold">
                    {activeSession === "starred"
                      ? "Starred Projects"
                      : "Recent Projects"}
                  </h2>

                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    {activeSession === "starred"
                      ? "Your favorite development projects."
                      : "Manage and continue your recent work."}
                  </p>
                </div>

                <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                  {displayedProjects?.length || 0} Projects
                </span>
              </div>

              {/* Loading */}
              {loadingProjects ? (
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
              ) : projectError ? (
                <div className="flex min-h-[250px] flex-col items-center justify-center border border-red-200 bg-red-50 p-6 text-center dark:border-red-900 dark:bg-red-950/20">
                  <p className="text-sm text-red-600 dark:text-red-400">
                    {projectError}
                  </p>

                  <button
                    onClick={fetchAllProjects}
                    className="mt-4 text-sm font-semibold text-[#789E43] underline"
                  >
                    Try again
                  </button>
                </div>
              ) : displayedProjects?.length === 0 ? (
                // Empty State
                <div className="flex min-h-[320px] flex-col items-center justify-center border border-dashed border-[#183D32]/20 px-6 text-center dark:border-white/15">
                  <div className="mb-5 flex h-16 w-16 items-center justify-center bg-[#183D32]/5 text-[#789E43] dark:bg-white/5">
                    <FaFolder size={25} />
                  </div>

                  <h3 className="text-lg font-bold">
                    {activeSession === "starred"
                      ? "No Starred Projects"
                      : "No Projects Yet"}
                  </h3>

                  <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500 dark:text-gray-400">
                    {activeSession === "starred"
                      ? "Star a project to see it here."
                      : "Create your first project and start building something amazing!"}
                  </p>

                  {activeSession === "projects" && (
                    <button
                      onClick={() => setShowCreateModal(true)}
                      className="mt-6 flex items-center gap-2 bg-[#183D32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#285545] dark:bg-[#C5F277] dark:text-[#183D32]"
                    >
                      <FaPlus size={12} />
                      Create Your First Project
                    </button>
                  )}
                </div>
              ) : (
                /* Project Cards */
<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
  {displayedProjects.map((project) => (
    <ProjectCard
      key={project._id}
      project={project}
      onOpen={handleOpenProject}
      onToggleStar={handleToggleStar}
      onDelete={handleDeleteProject}
    />
  ))}
</div>
              )}
            </section>
          </div>
        </main>
      </div>

      {/* Create Project Modal */}
      {showCreateModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-6 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !creatingProject) {
              setShowCreateModal(false);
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
                disabled={creatingProject}
                onClick={() => setShowCreateModal(false)}
                className="p-2 text-gray-500 transition hover:bg-gray-200 dark:hover:bg-white/10"
              >
                <FiX size={20} />
              </button>
            </div>

            <form onSubmit={handleCreateProject}>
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

              {projectError && (
                <p className="mt-3 text-sm text-red-500">
                  {projectError}
                </p>
              )}

              <div className="mt-7 flex justify-end gap-3">
                <button
                  type="button"
                  disabled={creatingProject}
                  onClick={() => setShowCreateModal(false)}
                  className="border border-[#183D32]/15 px-5 py-3 text-sm font-semibold text-[#183D32] transition hover:bg-gray-100 disabled:opacity-50 dark:border-white/10 dark:text-white dark:hover:bg-white/5"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={creatingProject || !projectName.trim()}
                  className="flex items-center gap-2 bg-[#183D32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#285545] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#C5F277] dark:text-[#183D32]"
                >
                  {creatingProject ? (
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
      )}
    </div>
  );
};

export default Dashboard;
