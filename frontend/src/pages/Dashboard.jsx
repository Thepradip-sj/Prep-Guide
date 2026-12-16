import { useState } from "react";
import { motion } from "motion/react";
import {
  Boxes,
  PanelLeft,
  Plus,
  FileText,
  Map,
  Star,
  Sparkles,
  LogOut,
} from "lucide-react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";
import { GiArtificialHive } from "react-icons/gi";
import { getCurrentUser } from "../api/user.api";
import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const STATS = [
  { label: "Total Interviews", value: "21", tag: "All Time", note: "Interviews Created" },
  { label: "Questions Solved", value: "126", tag: "Answered", note: "Across All Interviews" },
  { label: "Completed", value: "15", tag: "21 Total", note: "Interviews Finished" },
  { label: "Average Score", value: "23/100", tag: "Completed Only", note: "Average Performance" },
];

const RADAR_AXES = [
  "Correctness",
  "Clarity",
  "Relevance",
  "Detail",
  "Efficiency",
  "Communication",
  "Problem solving",
  "Creativity",
];

const TECHNICAL_SCORES = {
  subject: RADAR_AXES,
  data: [
    { axis: "Correctness", score: 62 },
    { axis: "Clarity", score: 70 },
    { axis: "Relevance", score: 66 },
    { axis: "Detail", score: 52 },
    { axis: "Efficiency", score: 40 },
    { axis: "Communication", score: 48 },
    { axis: "Problem solving", score: 58 },
    { axis: "Creativity", score: 55 },
  ],
};

const HR_SCORES = {
  data: [
    { axis: "Correctness", score: 78 },
    { axis: "Clarity", score: 82 },
    { axis: "Relevance", score: 74 },
    { axis: "Detail", score: 70 },
    { axis: "Efficiency", score: 66 },
    { axis: "Communication", score: 80 },
    { axis: "Problem solving", score: 60 },
    { axis: "Creativity", score: 72 },
  ],
};

const AGENTS = [
  { label: "Resume Builder", icon: FileText,path:"/resume-builder", },
  { label: "Roadmap Builder", icon: Map ,path:"/roadmap-builder",},
  { label: "Resume Scorer", icon: Star,path:"/scorer", },
];

// ---------------------------------------------------------------------------
// Small building blocks
// ---------------------------------------------------------------------------

function Sidebar() {
  const navigate = useNavigate();
  const [user,setUser]=useState("");
  useEffect(()=>
    {
      const getUser = async ()=>{
        try{
        const response=await getCurrentUser();
        setUser(response.user);
      }catch(error){
        console.log("Error in data");
      }
    }
       getUser();
      
    },[]
  )
  
  return (
    <aside className="flex h-screen w-72 shrink-0 flex-col border-r border-neutral-200 bg-white px-4 py-5">
      {/* Brand */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-full bg-neutral-900 text-white">
            <GiArtificialHive size={16}/>
          </div>
          <span className="text-[15px] font-semibold tracking-tight text-neutral-900">
            PrepGuide
          </span>
        </div>
        <button
          type="button"
          aria-label="Toggle sidebar"
          className="grid h-7 w-7 place-items-center rounded-md text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700"
        >
          <PanelLeft size={16} />
        </button>
      </div>

      {/* Create Interview */}
      <button
        type="button"
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
      >
        <Plus size={16} />
        Create Interview
      </button>

      {/* Agents */}
      <div className="mt-7">
        <p className="px-2 text-[11px] font-medium tracking-wide text-neutral-400">
          Agents
        </p>
        <nav className="mt-2 flex flex-col gap-0.5">
          {AGENTS.map(({ label, icon: Icon,path }) => (
            <button
              key={label}
              type="button"
              onClick={() => navigate(path)}
              className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-left text-sm text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
            >
              <Icon size={16} strokeWidth={1.75} />
              {label}
            </button>
          ))}
        </nav>
      </div>

      {/* Spacer pushes footer to bottom */}
      <div className="flex-1" />

      {/* Coins card */}
      <div className="flex items-center justify-between rounded-2xl bg-neutral-900 px-4 py-3.5 text-white">
        <div>
          <p className="flex items-center gap-1 text-[11px] font-medium tracking-wide text-neutral-400">
            <Sparkles size={12} className="text-amber-400" />
            Interview Coins
          </p>
          <p className="mt-0.5 text-lg font-semibold">3590</p>
        </div>
        <button
          type="button"
          aria-label="Add coins"
          className="grid h-8 w-8 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
        >
          <Plus size={16} />
        </button>
      </div>

      {/* User */}
      <div className="mt-3 flex items-center gap-2.5 px-1 py-1">
        <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-neutral-900 text-xs font-semibold text-white">
          {user?.name
            ? user.name
                .split(" ")
                .map(word => word[0])
                .join("")
                .toUpperCase()
            : "U"}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-neutral-900">{user.name}</p>
          <p className="truncate text-xs text-neutral-400">{user.email}</p>
        </div>
        <button
          type="button"
          aria-label="Sign out"
          className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700"
        >
          <LogOut size={14} />
        </button>
      </div>
    </aside>
  );
}

function StatCard({ label, value, tag, note, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.05 * index, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl bg-neutral-900 p-5"
    >
      <p className="text-[11px] font-medium tracking-wide text-neutral-400">
        {label.toUpperCase()}
      </p>
      <p className="mt-2 text-3xl font-semibold text-white">{value}</p>
      <div className="mt-3 flex items-center gap-2 text-xs text-neutral-400">
        <span className="rounded-md bg-white/10 px-2 py-1 font-medium text-neutral-200">
          {tag}
        </span>
        <span>{note}</span>
      </div>
    </motion.div>
  );
}

function RadarCard({ title, data, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15 + 0.1 * index, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl bg-neutral-900 px-4 pb-6 pt-6"
    >
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={data} outerRadius="72%">
            <PolarGrid stroke="rgba(255,255,255,0.15)" />
            <PolarAngleAxis
              dataKey="axis"
              tick={{ fill: "rgba(255,255,255,0.55)", fontSize: 11 }}
            />
            <Radar
              dataKey="score"
              stroke="rgba(255,255,255,0.9)"
              strokeWidth={1.5}
              fill="rgba(255,255,255,0.25)"
              fillOpacity={0.35}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-1 text-center text-base font-semibold text-white">{title}</p>
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function Dashboard() {
   const [user,setUser]=useState("");
  useEffect(()=>
    {
      const getUser = async ()=>{
        try{
        const response=await getCurrentUser();
        setUser(response.user);
      }catch(error){
        console.log("Error in data");
      }
    }
       getUser();
      
    },[]
  )


  return (
    <div className="flex min-h-screen w-full bg-white text-neutral-900">
      <Sidebar />

      <main className="flex-1 overflow-y-auto px-10 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-sm text-neutral-400">Overview</p>
          <h1 className="mt-1 flex items-center gap-2 text-3xl font-semibold tracking-tight">
            Hello,  {user?.name
            ? user.name
                .split(" ")[0]
                
            : "User"}
            <span aria-hidden className="inline-block origin-[70%_70%] animate-wave">
              👋
            </span>
          </h1>
        </motion.div>

        <div className="mt-5 border-t border-neutral-200" />

        {/* Stat cards */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} index={i} {...stat} />
          ))}
        </div>

        {/* Performance */}
        <div className="mt-10">
          <p className="text-[11px] font-medium tracking-wide text-neutral-400">
            PERFORMANCE
          </p>
          <h2 className="mt-1 text-xl font-semibold">Interview History</h2>

          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
            <RadarCard title="Technical Interviews (13)" data={TECHNICAL_SCORES.data} index={0} />
            <RadarCard title="HR Interviews (2)" data={HR_SCORES.data} index={1} />
          </div>
        </div>
      </main>
    </div>
  );
}