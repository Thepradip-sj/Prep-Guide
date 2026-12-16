import {getAuth} from "firebase-admin/auth";
import app from "../config/firebase.js";
import redis from "../../../shared/redis/redis.js";
import crypto from "crypto";
import User from "../models/user.model.js";


export const login=async (req,res)=>{
    try{
         console.log("1. Login controller reached");

        const { token } = req.body;

        console.log("2. Token received:", !!token);

        const decodedToken = await user.auth().verifyIdToken(token);

        console.log("3. Firebase token verified");

        // Your remaining login logic here

        console.log("4. Sending response");

       
        if(!token){
            return res.status(400).json({message:"Token is required"});
        }
        const decoded=await getAuth(app).verifyIdToken(token);
        let user=await User.findOne(
            {
                firebaseUid:decoded.uid
            }
        )
        if(!user){
            user=await User.create({
                firebaseUid:decoded.uid,
                name:decoded.name,
                email:decoded.email,
                avatar:decoded.picture
            })
        }
        //Generate a session cookie and set it in the response
        const sessionId=crypto.randomUUID();

        await redis.set(`session:${sessionId}`,JSON.stringify({
            userId:user._id,
            name:user.name,
            email:user.email,
            interviewCoin:user.interviewCoin
        }),"EX",7*24*60*60); //Expire in 7 days

        res.cookie("session",sessionId,{
            httpOnly:true,
            secure:false,
            sameSite:"strict",
            maxAge:7*24*60*60*1000
        });

        return res.status(200).json({
            user,
            message: "Login successful"
        });

    }catch(error){
        console.error("Error during login:",error);
    }
};


export const logout=async (req,res)=>{
    try{
        const sessionId=req.cookies?.session;
        if(sessionId){
            await redis.del(`session:${sessionId}`);
        }
        res.clearCookie("session",{
            httpOnly:true,
            secure:false,
            sameSite:"strict"
        });

        return res.status(200).json({message:"Logout successful"});
    }catch(error){
        return res.status(500).json({message:"Internal server error"});
    }

};