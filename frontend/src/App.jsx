
import {BrowserRouter,Route,Routes} from "react-router-dom"
import Dashboard from "./pages/Dashboard";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import getCurrentUser from "./features/getCurrentUser";
import { setUserData } from "./redux/userSlice";
import ProjectPage from "./pages/ProjectPage";




function App() {
   const dispatch = useDispatch();

  useEffect(() => {
    const getUser = async () => {
      const data = await getCurrentUser();
      dispatch(setUserData(data));
    };
    getUser();
  }, [dispatch]);
 

  return (
   <BrowserRouter>
   <Routes>
    <Route path="/" element={<Dashboard/>}/>
     <Route path="/project/:id" element={<ProjectPage/>}/>

   </Routes>

   </BrowserRouter>
   
  )
}

export default App
