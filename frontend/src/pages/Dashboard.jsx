import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import {
  FiArrowUpRight,
  FiCode,
  FiCommand,
  FiCpu,
  FiGithub,
  FiLayers,
  FiMove,
  FiShield,
} from "react-icons/fi";

import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../../utils/firebase.js";
import { login } from "../features/Login";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "../redux/userSlice.js";
import Navbar from "../components/Navbar.jsx";
import Sidebar from "../components/Sidebar.jsx";

const Dashboard = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.user);
  console.log(userData, "Hello user");

  const googleLogin = async () => {
    if (isLoading) return;

    try {
      setIsLoading(true);
      setError("");

      const result = await signInWithPopup(auth, googleProvider);
      const token = await result.user.getIdToken();

      const data = await login(token);
      dispatch(setUserData(data));
    } catch (error) {
      console.error("Login Failed:", error);

      setError(
        error?.response?.data?.message ||
          error?.message ||
          "Unable to sign in. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (!userData) {
    return (
      <main className="min-h-screen bg-[#F4F1E8] text-[#183D32]">
        {/* Navbar */}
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

        {/* Main Layout */}
        <section className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 pb-16 pt-10 md:px-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:py-20">
          {/* Left Editorial Section */}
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
              A focused workspace where artificial intelligence meets the art of
              software development. Think through problems, shape your ideas,
              and create something meaningful.
            </p>

            {/* Feature Blocks */}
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

          {/* Right Login Section */}
          <div className="relative">
            {/* Decorative Number */}
            <div className="absolute -right-2 -top-12 hidden select-none text-[130px] font-black leading-none tracking-tighter text-[#183D32]/[0.045] md:block">
              01
            </div>

            <div className="relative border border-[#183D32]/15 bg-[#FBFAF5] shadow-[12px_12px_0px_#183D32]">
              {/* Card Header */}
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

                {/* Error */}
                {error && (
                  <div
                    role="alert"
                    className="mt-7 border border-red-300 bg-red-50 p-3 text-sm text-red-700"
                  >
                    {error}
                  </div>
                )}

                {/* Google Login */}
                <button
                  onClick={googleLogin}
                  disabled={isLoading}
                  className="group mt-9 flex w-full items-center justify-between border border-[#183D32] bg-[#183D32] px-5 py-4 text-white transition duration-300 hover:bg-[#285545] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span className="flex items-center gap-3 text-sm font-semibold">
                    <FcGoogle size={22} />
                    {isLoading ? "Connecting..." : "Continue with Google"}
                  </span>

                  <FiArrowUpRight
                    size={20}
                    className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </button>

                {/* Separator */}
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
                    Your account is protected with Firebase Authentication. Your
                    credentials remain secure.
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

              {/* Bottom Strip */}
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
  } else {
    return <div>
      <div/>
      <div/>

      <div>
        <Navbar/>
      </div>
      <div>
        <Sidebar/>
      </div>
    </div>;
  }
};

export default Dashboard;
