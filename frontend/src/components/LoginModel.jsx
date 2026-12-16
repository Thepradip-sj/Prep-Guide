import React from 'react';
import {FaTimes} from 'react-icons/fa';
import { motion } from "motion/react";
import {FcGoogle} from 'react-icons/fc';
import { signInWithPopup } from 'firebase/auth'
import { auth, googleProvider } from '../../utils/firebase.js'
import api from '../../utils/axios.js'

const LoginModel = ({onClose,setUser}) => {
    // Send Firebase ID token to backend 
  // const handleLogin = async (token) => { 
  //   try {  
  //     const { data } = await api.post("/auth/login", { token: token, }); 
  //     setUser(data.user);
      
  //   } catch (error) { 
  //     console.error("Backend login error:", error); 
      
  //     if (error.response) { 
  //       console.error("Status:", error.response.status); 
  //       console.error("Response:", error.response.data); 
  //     } 
  //   } 
  // }
      // Google login 
      const googleLogin = async () => { 
        try { 
        
          console.log("Step 1: Starting Google Login");

        const result = await signInWithPopup(auth, googleProvider);

        console.log("Step 2: Firebase Authentication Successful");
        console.log("User Email:", result.user.email);

        const token = await result.user.getIdToken();

        console.log("Step 3: Firebase Token Generated:", !!token);
        const response = await api.post("/auth/login", {
            token: token
        });

        console.log("Step 4: Backend Login Successful");
        console.log("Backend Response:", response.data);
         setUser(response?.data);
         onClose();
         // Send token to backend 
        // await handleLogin(token); 
        
         } catch (error) {
          console.error("GOOGLE LOGIN ERROR");
        console.error("Error Code:", error.code);
        console.error("Error Message:", error.message);
        console.error("Error Response:", error.response?.data);
        console.error("HTTP Status:", error.response?.status);
        //      console.error("Google login error:", error); 
        //      if (error.code === "auth/popup-blocked")
        //          { console.error( "Google popup was blocked by the browser. Please allow popups for localhost." ); } 
        //      if (error.code === "auth/popup-closed-by-user") 
        //         { console.error("Google login popup was closed.");        
        //         } 
        //     } 
         }
        }


  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-md px-4 bg-opacity-50 flex items-center justify-center z-50">
      <div className="relative w-full max-w-sm bg-[#0A0A0A]/80 backdrop-blur-2xl border border-white/10 rounded-2xl overflow-hidden shadow-[0_4px_30px_rgba(0,0,0,0.25)]">
       <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent pointer-events-none"/>
       <div className="relative p-7">
        <button onClick={onClose} className="absolute top-4 right-4 text-white/30 hover:text-gray-300 transition-colors duration-300">
          <FaTimes size={16}/>
        </button>
        <h2 className="text-lg font-bold text-center text-white mb-2">Sign In to Prep<span className="text-[#FF0000] ">Guide</span> </h2>
        <p className="text-white/45 text-center">Continue your AI Interview journey</p>
        <div className="mt-7">
            <motion.button className="w-full flex items-center justify-center gap-2 p-3 bg-white/10 backdrop-blur-md text-white rounded-lg cursor-pointer transition-all border border-white/15 hover:border-white/25 shadow-[0_4px_10px_rgba(0,0,0,0.2)]" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={googleLogin}>
                <FcGoogle size="25"/>
                <span>Continue with Google</span>
            </motion.button>
        </div>
        </div>
        <div className="relative border-t border-white/10 bg-black/30 p-4 text-center">
            <p className="text-white/30 text-xs">Secure authentication powered by Firebase</p>
        </div>
      </div>
    </div>
  )
}

export default LoginModel