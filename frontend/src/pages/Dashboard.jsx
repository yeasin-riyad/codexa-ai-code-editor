import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../../utils/firebase.js";

import { login } from "../features/Login.js";

import {
  toggleStar,
  deleteProject,
  createProject,
  getProjects,
} from "../features/Project.js";

import {
  setProjects,
  addProject,
  updateProject,
  removeProject,
  setCurrentProject,
} from "../redux/projectSlice.js";

import { setUserData } from "../redux/userSlice.js";

import Navbar from "../components/Navbar.jsx";
import Sidebar from "../components/Sidebar.jsx";

import LoginScreen from "../components/dashboard/LoginScreen.jsx";
import DashboardHeader from "../components/dashboard/DashboardHeader.jsx";
import ProjectSection from "../components/dashboard/ProjectSection.jsx";
import CreateProjectModal from "../components/dashboard/CreateProjectModal.jsx";

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Redux State
  const { userData } = useSelector((state) => state.user);

  const { projects } = useSelector((state) => state.project);

  // Authentication State
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Dashboard State
  const [activeSession, setActiveSession] = useState("projects");

  const [loadingProjects, setLoadingProjects] = useState(false);
  const [projectError, setProjectError] = useState("");

  // Create Project State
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

  // Fetch All Projects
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
        error?.response?.data?.message ||
          error?.message ||
          "Unable to load projects."
      );
    } finally {
      setLoadingProjects(false);
    }
  }, [dispatch]);

  // Fetch Projects After Authentication
  useEffect(() => {
    if (userData) {
      fetchAllProjects();
    }
  }, [userData, fetchAllProjects]);

  // Open Create Project Modal
  const handleOpenCreateModal = () => {
    setProjectError("");
    setProjectName("");
    setProjectDescription("");
    setShowCreateModal(true);
  };

  // Close Create Project Modal
  const handleCloseCreateModal = () => {
    if (creatingProject) return;

    setShowCreateModal(false);
    setProjectError("");
  };

  // Create Project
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

      // Update Redux
      dispatch(addProject(newProject));

      // Reset Form
      setProjectName("");
      setProjectDescription("");

      // Close Modal
      setShowCreateModal(false);

      // Switch to Projects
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

  // Open Project
  const handleOpenProject = (project) => {
    if (!project?._id) return;

    // Save selected project in Redux
    dispatch(setCurrentProject(project));

    // Navigate to Project Editor
    navigate(`/project/${project._id}`);
  };

  // Toggle Project Star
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
        error?.response?.data?.message ||
          error?.message ||
          "Unable to update project."
      );
    }
  };

  // Delete Project
  const handleDeleteProject = async (projectId) => {
    try {
      const response = await deleteProject(projectId);

      if (!response?.success) {
        return false;
      }

      dispatch(removeProject(projectId));

      return true;
    } catch (error) {
      console.error("Delete Project Error:", error);

      return false;
    }
  };

  // Filter Starred Projects
  const starredProjects = projects.filter(
    (project) => project.starred === true
  );

  const displayedProjects =
    activeSession === "starred" ? starredProjects : projects;

  // User Information
  const userName =
    userData?.user?.name ||
    userData?.user?.displayName ||
    userData?.name ||
    userData?.displayName ||
    "Developer";

  // Login Screen
  if (!userData) {
    return (
      <LoginScreen
        onLogin={googleLogin}
        loading={isLoading}
        error={error}
      />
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
            <DashboardHeader
              userName={userName}
              onCreateProject={handleOpenCreateModal}
            />

            {/* Project Section */}
            <ProjectSection
              projects={displayedProjects}
              activeSession={activeSession}
              loading={loadingProjects}
              error={projectError}
              onRetry={fetchAllProjects}
              onOpenProject={handleOpenProject}
              onToggleStar={handleToggleStar}
              onDeleteProject={handleDeleteProject}
              onCreateProject={handleOpenCreateModal}
            />
          </div>
        </main>
      </div>

      {/* Create Project Modal */}
      <CreateProjectModal
        open={showCreateModal}
        onClose={handleCloseCreateModal}
        onSubmit={handleCreateProject}
        projectName={projectName}
        setProjectName={setProjectName}
        projectDescription={projectDescription}
        setProjectDescription={setProjectDescription}
        creating={creatingProject}
        error={projectError}
      />
    </div>
  );
};

export default Dashboard;