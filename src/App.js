import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Camera from "./pages/Camera";
import Patients from "./pages/Patients";
import Report from "./pages/Report";
import Reports from "./pages/Reports";
import Login from "./pages/Login";

import AuthProvider from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

function Layout(){
 const location = useLocation();

 // hide navbar on login page
 const hideNav = location.pathname === "/login";

 return(
  <>
   {!hideNav && <Navbar/>}

   <div style={{padding:20}}>
    <Routes>

     <Route path="/login" element={<Login/>} />

     <Route path="/" element={
      <ProtectedRoute>
       <Dashboard/>
      </ProtectedRoute>
     }/>

     <Route path="/camera" element={
      <ProtectedRoute>
       <Camera/>
      </ProtectedRoute>
     }/>

     <Route path="/patients" element={
      <ProtectedRoute>
       <Patients/>
      </ProtectedRoute>
     }/>

     <Route path="/report/:pid" element={
      <ProtectedRoute>
       <Report/>
      </ProtectedRoute>
     }/>

     <Route path="/reports" element={
      <ProtectedRoute>
       <Reports/>
      </ProtectedRoute>
     }/>

    </Routes>
   </div>
  </>
 )
}

export default function App(){
 return(
  <AuthProvider>
   <BrowserRouter>
    <Layout/>
   </BrowserRouter>
  </AuthProvider>
 )
}
