import { FcGoogle } from "react-icons/fc";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../utils/firebase";
import { useState } from "react";
import { login } from "../features/Login";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "../redux/userSlice.js";


const Dashboard = () => {
     const [isLoading, setIsLoading] = useState(false);
     const dispatch= useDispatch();

  

  const googleLogin = async () => {
    try {
      setIsLoading(true);

      const result = await signInWithPopup(auth, googleProvider);
      const token = await result.user.getIdToken();

     const data=  await login(token);
     dispatch(setUserData(data))

    } catch (error) {
      console.error("Login Failed:", error);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className=''>
        <div className=''/>

        <div className=''>
            <div>
                <span>
                    AI
                </span>
                <h2>Welcome to CodexaAI</h2>
                <p className=''>Sign in to access your projcts and continue building.</p>
                <button>
                    <FcGoogle />
                    Continue with Google

                </button>
            </div>

        </div>
      
    </div>
  )
}

export default Dashboard
