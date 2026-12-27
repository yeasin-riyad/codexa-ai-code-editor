
import {BrowserRouter,Route,Routes} from "react-router-dom"
import Dashboard from "./pages/Dashboard";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import getCurrentUser from "./features/getCurrentUser";
import { setUserData } from "./redux/userSlice";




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
    <Route path="/" element={<Dashboard/>}>

    </Route>
   </Routes>

   </BrowserRouter>
   
  )
}

export default App
