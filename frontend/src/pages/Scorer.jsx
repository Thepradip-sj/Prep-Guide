import React from 'react'
import { useNavigate } from "react-router-dom";
import { motion } from 'motion/react';
import { useState } from 'react';
import api from '../../utils/axios.js';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { setResume } from '../redux/resumeslice.js';
import { FiUploadCloud, FiFileText, FiCheckCircle, FiAlertCircle, FiAward } from 'react-icons/fi';
import axios from 'axios';
import { UploadCloud } from 'lucide-react';
import { FiUser,FiZap,FiTrendingUp } from "react-icons/fi";
import { RadialBarChart,RadialBar,PolarAngleAxis } from "recharts";

const ScoreRing = ({ score }) => {
  const color =
    score >= 75
      ? "#7c3aed"
      : score >= 50
      ? "#f59e0b"
      : "#ef4444";

  return (
    <div className="relative flex items-center justify-center">
      <RadialBarChart
        width={110}
        height={110}
        cx={55}
        cy={55}
        innerRadius={40}
        outerRadius={53}
        startAngle={90}
        endAngle={-270}
        data={[{ value: score, fill: color }]}
        barSize={8}
      >
        <PolarAngleAxis type="number" domain={[0,100]} tick={false}/>
        <RadialBar
          dataKey="value"
          cornerRadius={8}
          background={{fill:"#e5e7eb"}}
        />
        </RadialBarChart>
        <div className="absolute flex items-center">
          <span className="text-lg font-bold text-white leading-none">{score}</span>
          <span className="text-[9px] text-gray-400 m-0.5">/100</span>
        </div>
    </div>
  );
};
const Tag = ({ text, color }) => {
  const styles = {
    purple: "bg-purple-50 text-purple-700 border-purple-200",
    red: "bg-red-50 text-red-700 border-red-200",
    green: "bg-green-50 text-green-700 border-green-200",
    yellow: "bg-yellow-50 text-yellow-700 border-yellow-200",
  };

  return (
    <div
      className={`text-[10px] px-1.5 py-1 rounded-md border font-medium ${styles[color]}`}
    >
      {text}
    </div>
  );
};
const Navbar = ({ label }) => {
  const navigate = useNavigate();

  return (
    <nav className="fixed inset-x-0 top-0 z-20 border-b border-black/8 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-12 max-w-7xl items-center justify-start px-3 sm:h-14">
        <div
          onClick={() => navigate("/dashboard")}
          className="flex cursor-pointer items-center gap-1.5"
        >
          <span className="text-sm font-extrabold sm:text-base text-[#0A0A0A]">
            PrepGuide
          </span>

          <span className="hidden rounded bg-black/5 px-1.5 py-0.5 text-[10px] text-black/50 sm:block">
            {label}
          </span>
        </div>
      </div>
    </nav>
  );
};


function Scorer() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const dispatch=useDispatch();
  const resumeState = useSelector((state) => state.resume);
  const { resume } = resumeState;


  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

 const uploadResume = async () => {
    if(!file){
      alert("Please select a PDF");
      return;
    }
    try {
      setLoading(true)
      const formData = new FormData()
      formData.append("resume",file)

      const response = await api.post("/resume/upload",formData)

      const resume = response.data?.data;
      console.log(resume);
      dispatch(setResume(resume));
      console.log(resume.name);
    } catch (error) {
      console.log(error)
      alert("Upload failed")
    }
    finally {
    setLoading(false);
  }
  }
  if(resume){
    return(
     <div className="min-h-screen w-full bg-white text-[#0A0A0A]">
      <Navbar label="Resume Scorer" />
      <section className="max-w-6xl mx-auto px-3 pt-18 sm:pt-20 pb-8 space-y-3.5">
        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className=""> 
            <p className="text-[10px] text-black/40 tracking-wide uppercase mb-0.5">
              Resume Analysis
            </p>
            <h2 className="text-lg font-bold">
              {resume?.name}
            </h2>
          </div>

          <button
            onClick={() => dispatch(setResume(null))}
            className="text-[10px] sm:text-xs text-black/50 hover:text-black border border-black/15 hover:border-black/35 px-2.5 py-1 rounded-lg transition-colors"
            >
            Re-upload
          </button>
          </div>
          <motion.div
            initial={{y:20,opacity:0}}
            animate={{y:0,opacity:1}}
            transition={{duration:0.5,delay:0.05}}
            className="relative overflow-hidden bg-[#000000]/90 backdrop-blur-2xl border border-white/10 rounded-2xl p-4 flex flex-col items-center gap-4 sm:flex-row shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
              >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent pointer-events-none" />
           <div className="relative">
            <ScoreRing score={resume?.score} />
          </div>

          <div className="relative">
            <p className="text-white/50 text-xs mb-0.5">
              Resume Score
            </p>

            <p className="text-lg sm:text-xl font-bold mb-1.5 text-white">
              {resume?.score >= 75
                ? "Strong"
                : resume?.score >= 50
                ? "Average"
                : "Needs Work"}
            </p>

            <div className="flex items-center gap-1.5">
              <FiUser className="text-purple-400 text-xs" />
              <span className="text-xs text-purple-300">
                {resume?.suggestedRole}
              </span>
            </div>
          </div>
          </motion.div>
          {/*Strength and weakness*/}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <motion.div
            initial={{y:20,opacity:0}}
            animate={{y:0,opacity:1}}
            transition={{duration:0.5,delay:0.05}}
            className="relative overflow-hidden bg-[#000000]/90 backdrop-blur-2xl border border-white/10 rounded-2xl p-4 items-center sm:flex-row shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent pointer-events-none" />
                <div className="relative flex items-center gap-1.5 mb-2.5">
                  <FiAlertCircle className="text-green-400" size={14} />
                  <span className="text-xs font-semibold text-white">
                    Strengths
                  </span>
                </div>

                <div className="relative flex flex-wrap gap-1.5">
                    {resume?.strengths?.map(s=><Tag key={s} text={s} color="green"/>)}
                </div>
          </motion.div>

           <motion.div
            initial={{y:20,opacity:0}}
            animate={{y:0,opacity:1}}
            transition={{duration:0.5,delay:0.05}}
            className="relative overflow-hidden bg-[#000000]/90 backdrop-blur-2xl border border-white/10 rounded-2xl p-4 items-center sm:flex-row shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent pointer-events-none" />
                <div className="relative flex items-center gap-1.5 mb-2.5">
                  <FiAlertCircle className="text-yellow-400" size={14} />
                  <span className="text-xs font-semibold text-white">
                    Weaknesses
                  </span>
                </div>

                <div className="relative flex flex-wrap gap-1.5">
                    {resume?.weakness?.map(s=><Tag key={s} text={s} color="yellow"/>)}
                </div>
          </motion.div>
          </div>
          {/*Missing Skilss*/}
           <motion.div
            initial={{y:20,opacity:0}}
            animate={{y:0,opacity:1}}
            transition={{duration:0.5,delay:0.05}}
            className="relative overflow-hidden bg-[#000000]/90 backdrop-blur-2xl border border-white/10 rounded-2xl p-4 items-center sm:flex-row shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent pointer-events-none" />
                <div className="relative flex items-center gap-1.5 mb-2.5">
                  <FiZap className="text-red-400" size={14} />
                  <span className="text-xs font-semibold text-white">
                    MissingSkills
                  </span>
                </div>

                <div className="relative flex flex-wrap gap-1.5">
                    {resume?.missingSkills?.map(s=><Tag key={s} text={s} color="red"/>)}
                </div>
          </motion.div>
          {/*Recommendations*/}
           <motion.div
            initial={{y:20,opacity:0}}
            animate={{y:0,opacity:1}}
            transition={{duration:0.5,delay:0.05}}
            className="relative overflow-hidden bg-[#000000]/90 backdrop-blur-2xl border border-white/10 rounded-2xl p-4 items-center sm:flex-row shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent pointer-events-none" />
                <div className="relative flex items-center gap-1.5 mb-2.5">
                  <FiTrendingUp className="text-red-400" size={14} />
                  <span className="text-xs font-semibold text-white">
                    Recommendations
                  </span>
                </div>

                <div className="relative flex flex-wrap gap-1.5">
                    {resume?.recommendations?.map(s=><Tag key={s} text={s} color="red"/>)}
                </div>
          </motion.div>
          
         </section>
         </div>
  )
}
  return (
    <div className="min-h-screen">
      <Navbar label="Resume Scorer" />
      <section className="min-h-screen mx-auto px-4 pt-24 pb-12 flex justify-center items-center">
        {/* Updated Upload Card with Step Progress Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md bg-[#121212] text-white rounded-3xl p-10 px-16 shadow-2xl flex flex-col gap-5 border border-white/10"
        >
          {/* Step Indicator & Progress Bar */}
          <div>
            <div className="flex justify-between items-center text-xs tracking-wider font-semibold text-gray-400 mb-2 uppercase">
              <span>Step 1 to 2 {resume?.name || "Resume"}</span>
            </div>
            <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-white h-full w-1/2 rounded-full"></div>
            </div>
          </div>

          {/* Title and Subtitle */}
          <div>
            <h2 className="text-xl font-bold text-white">Upload Your Resume</h2>
            <p className="text-xs text-gray-400 mt-1">
              We'll score it and give you actionable feedback
            </p>
          </div>

          {/* Upload Dropzone */}
          <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-zinc-700 hover:border-zinc-500 bg-[#1a1a1a] rounded-2xl cursor-pointer transition-colors px-4 text-center">
            <UploadCloud className="w-10 h-10 text-gray-300 mb-3" />
            
            <span className="text-sm font-medium text-white truncate max-w-full px-2">
              {file ? file.name : "Choose a file or drag & drop"}
            </span>
            
            <span className="text-[11px] text-gray-500 mt-1">
              PDF only · Max 20MB
            </span>

            <input
              type="file"
              accept=".pdf"
              className="hidden"
              onChange={handleFileChange}
            />
          </label>

          {/* Action Button */}
          <button
            onClick={uploadResume}
            disabled={!file || loading}
            className="w-full py-3 bg-white text-black text-sm font-semibold rounded-2xl hover:bg-gray-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
          >
            {loading ? 'Analyzing Resume...' : 'Analyze Resume'}
          </button>
        </motion.div>

        {/* Results Section */}
        {result && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full mt-10 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {/* Overall Score Badge */}
            <div className="bg-black/70 border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center backdrop-blur-xl">
              <FiAward className="text-5xl text-yellow-400 mb-2" />
              <span className="text-4xl font-extrabold text-white">{result.score || 85}/100</span>
              <span className="text-gray-400 text-sm mt-1">Overall Match Score</span>
            </div>

            {/* Recommendations / Insights */}
            <div className="md:col-span-2 bg-black/70 border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
              <h3 className="text-lg font-semibold mb-4 text-white flex items-center gap-2">
                <FiCheckCircle className="text-green-400" /> Key Strengths
              </h3>
              <ul className="list-disc list-inside text-gray-300 text-sm space-y-2 mb-6">
                {(result.strengths || [
                  'Strong technical skill alignment with core requirements.',
                  'Clear and well-formatted section headers.',
                ]).map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>

              <h3 className="text-lg font-semibold mb-4 text-white flex items-center gap-2">
                <FiAlertCircle className="text-amber-400" /> Improvements & Suggestions
              </h3>
              <ul className="list-disc list-inside text-gray-300 text-sm space-y-2">
                {(result.improvements || [
                  'Include measurable metrics in project descriptions.',
                  'Add a direct link to GitHub or live demo portfolios.',
                ]).map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </section>
    </div>
  );
}

export default Scorer;