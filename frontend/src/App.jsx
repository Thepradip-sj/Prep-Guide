import React from 'react'
import { signInWithPopup } from 'firebase/auth'
import { auth, googleProvider } from '../utils/firebase.js'
import api from '../utils/axios.js'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import { useEffect } from 'react'
import  {getCurrentUser}  from './api/user.api.js';
import { Navigate } from 'react-router-dom';
import Scorer from './pages/Scorer.jsx';
import ResumeBuilder from './pages/ResumeBuilder.jsx'


const App = () => {
  const [user, setUser] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  useEffect(() => {
    const getUser = async () => {
      try {
        const data = await getCurrentUser();
        setUser(data?.user);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching current user:", error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    }
    getUser();
  },[]);

  //Loading
  if(loading){
    return(
      <div className="fixed top-0 left-0 w-full z-[9999]">
        <div className="h-1 bg-black animate-pulse w-full"/>
      </div>
    )
  }
  {/*
  // Send Firebase ID token to backend 
  const handleLogin = async (token) => { 
    try { console.log("Sending token to backend..."); 
      const { data } = await api.post("/auth/login", { token: token, }); 
      console.log("Backend response:", data); 
    } catch (error) { 
      console.error("Backend login error:", error); 
      
      if (error.response) { console.error("Status:", error.response.status); 
        console.error("Response:", error.response.data); } } 
      }
      // Google login 
      const googleLogin = async () => { try { console.log("1. Starting Google login...");
         const result = await signInWithPopup( auth, googleProvider ); 
         console.log("2. Google login successful"); 
         console.log("Firebase user:", result.user); 
         // Get Firebase ID token 
         const token = await result.user.getIdToken(); 
         console.log("3. Firebase ID token received"); 
         // Send token to backend await handleLogin(token); 
         console.log("4. Login process completed"); 
         } catch (error) { console.error("Google login error:", error); if (error.code === "auth/popup-blocked") { console.error( "Google popup was blocked by the browser. Please allow popups for localhost." ); } if (error.code === "auth/popup-closed-by-user") { console.error("Google login popup was closed."); } } }
  */}
         return (
          <>
      {/* <div className="w-full h-screen flex items-center justify-center"> */}
      {/*<button className="w-5xl h-24 bg-blue-500 text-white" onClick={googleLogin}>
        Continue with Google
      </button>*/}
      <Routes>
        <Route path="/" element={user ? <Navigate to="/dashboard" replace/> : <Home setUser={setUser} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={user ? <Dashboard user={user} setUser={setUser} /> : <Navigate to="/" replace />} />
        <Route path="/scorer" element={user ? <Scorer user={user} setUser={setUser} /> : <Navigate to="/" replace />} />
        <Route path="/resume-builder" element={user ? <ResumeBuilder user={user} setUser={setUser} /> : <Navigate to="/" replace />} />
      </Routes>
    {/* // </div> */}
    </>
  )
}

export default App;