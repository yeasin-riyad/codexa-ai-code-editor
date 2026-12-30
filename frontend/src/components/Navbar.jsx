
import { useEffect, useRef, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { signOut } from "firebase/auth";

import { auth } from "../../utils/firebase";
import { setUserData } from "../redux/userSlice";
import { logout } from "../features/logout";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [isDark, setIsDark] = useState(true);
  const [showProfile, setShowProfile] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const navigate= useNavigate()


  const { userData } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const profileRef = useRef(null);

  // Load saved theme
  useEffect(() => {
    const theme = localStorage.getItem("theme");
    const dark = theme ? theme === "dark" : true;

    document.documentElement.classList.toggle("dark", dark);
    setIsDark(dark);

    if (!theme) {
      localStorage.setItem("theme", "dark");
    }
  }, []);

  // Close popup when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setShowProfile(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Toggle theme
  const toggleTheme = () => {
    const nextTheme = !isDark;

    setIsDark(nextTheme);

    document.documentElement.classList.toggle(
      "dark",
      nextTheme
    );

    localStorage.setItem(
      "theme",
      nextTheme ? "dark" : "light"
    );
  };

  



const handleLogout = async () => {
  if (isLoggingOut) return;

  setIsLoggingOut(true);

  try {
    // 1. Clear backend authentication cookie
    const response = await logout();

    if (!response?.success) {
      throw new Error("Backend logout failed");
    }

    // 2. Sign out from Firebase
    await signOut(auth);

    // 3. Clear Redux user data
    dispatch(setUserData(null));

    // 4. Close profile popup
    setShowProfile(false);

    // 5. Redirect to login page
    navigate("/", { replace: true });

  } catch (error) {
    console.error("Logout Error:", error);
  } finally {
    setIsLoggingOut(false);
  }
};

  // Get user email
  const userEmail = userData?.user?.email || userData?.email;

  // Get user avatar initial
  const userInitial = userEmail
    ? userEmail.charAt(0).toUpperCase()
    : "U";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/90 backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-[#0A0A0A]/90">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">

        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-black text-white dark:bg-white dark:text-black">
            <span className="text-lg font-black">C</span>
          </div>

          <div>
            <h1 className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">
              Codexa<span className="text-orange-500">AI</span>
            </h1>

            <p className="text-[10px] font-medium tracking-[0.2em] text-gray-500 dark:text-gray-400">
              CODE INTELLIGENCE
            </p>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            type="button"
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 text-gray-700 transition-all duration-200 hover:bg-gray-100 dark:border-white/10 dark:bg-white/5 dark:text-gray-300 dark:hover:bg-white/10"
          >
            {isDark ? (
              <FaSun className="text-base text-orange-400" />
            ) : (
              <FaMoon className="text-base" />
            )}
          </button>

          {/* Profile Dropdown */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setShowProfile((prev) => !prev)}
              aria-label="Open user profile"
              aria-expanded={showProfile}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500 text-sm font-bold text-white transition-all hover:scale-105 hover:bg-orange-600"
            >
              {userInitial}
            </button>

            {/* Popup */}
            {showProfile && (
              <div className="absolute right-0 top-14 z-50 w-72 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl dark:border-white/10 dark:bg-[#171717]">

                {/* User Information */}
                <div className="border-b border-gray-200 px-4 py-4 dark:border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-500 text-lg font-bold text-white">
                      {userInitial}
                    </div>

                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">
                        Signed in
                      </p>

                      <p className="truncate text-xs text-gray-500 dark:text-gray-400">
                        {userEmail || "No email available"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Logout */}
                <div className="p-2">
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-500 transition-colors hover:bg-red-50 dark:hover:bg-red-500/10"
                  >
                    <FiLogOut className="text-base" />
                    <span>Logout</span>
                  </button>
                </div>

              </div>
            )}
          </div>

        </div>
      </nav>
    </header>
  );
};

export default Navbar;
