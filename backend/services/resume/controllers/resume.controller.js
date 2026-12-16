import redis from "../../../shared/redis/redis.js";
import extractText from "../config/pdf.js";
import { resumeAgent } from "../agents/resume.agent.js";
import Resume from "../model/resume.model.js";
import fs from "fs";
import llm from "../config/llm.js";
import { SystemMessage } from "@langchain/core/messages";



export const uploadResume=async(req,res)=>{
    const file = req.file;
    try{
        
        if(!file){
            return res.status(400).json({success:false,message:"Resume PDF is required"})
        }
        const userId=req.headers["x-user-id"];
        if(!userId){
            return res.satus(400).json({success:false,message:"userId is required"})
        }
        const resumeText=await extractText(file.path)
        const aiResponse=await resumeAgent(resumeText)
        const resumeData=JSON.parse(aiResponse)
        let resume=await Resume.findOne({userId})

        if(resume){
            Object.assign(
                resume,{
                ...resumeData,
                extractedText:resumeText
                }
                
            )
            await resume.save(1)
        }else{
            resume=await Resume.create({
                userId,
                ...resumeData,
                extractedText:resumeText
            }

            )
        }

        await redis.set(`resume:${userId}`,JSON.stringify(resume))
        if (fs.existsSync(file.path)) {
            fs.unlinkSync(file.path);
        }
        return res.status(200).json({
            success:true,
            data:resume,
            message:"Resume analyzed successfully"
        })

    }catch(error){

        console.log("Error",error);
        if(file){
            await fs.unlinkSync(file.path)
        }
        return res.status(500).json({
            success:false,
            message:error.message,
        })
    }
}

export const getResume = async (req, res) => {
  try {
    const userId = req.headers["x-user-id"];

    // Check Redis cache first
    const cache = await redis.get(`resume:${userId}`);

    if (cache) {
      return res.status(200).json({
        success: true,
        source: "redis",
        data: JSON.parse(cache),
      });
    }

    // If not found in Redis, fetch from MongoDB
    const resume = await Resume.findOne({ userId });

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found",
      });
    }

    // Store result in Redis
    await redis.set(
      `resume:${userId}`,
      JSON.stringify(resume)
    );

    return res.status(200).json({
      success: true,
      source: "mongodb",
      data: resume,
    });
  } catch (error) {
    console.error("Get resume error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch resume",
      error: error.message,
    });
  }
};