import React, { useState } from "react";
import { motion } from "motion/react";
import { GiArtificialHive } from "react-icons/gi";
import {FiMap,FiBarChart2,FiMic,FiFileText} from "react-icons/fi"

import LoginModel from "../components/LoginModel";
import dashboard from "../assets/image.png";

const Home = ({ setUser }) => {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <div className="w-full bg-white text-[#0A0A0A] font-sans overflow-x-hidden">
      {/* ================= NAVBAR ================= */}
      <motion.nav
        className="
          fixed top-0 left-0 right-0
          h-[52px]
          bg-white/80
          backdrop-blur-xl
          border-b border-black/5
          shadow-md
          z-50
          flex items-center justify-between
          px-5
        "
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.5,
          ease: "easeOut",
        }}
      >

        {/* Logo */}
        <div className="flex items-center gap-2">
          <GiArtificialHive size={32} />

          <p className="text-xl font-bold text-[#0A0A0A]">
            Prep<span className="text-[#FF0000]">Guide</span>
          </p>
        </div>

        {/* Login Button */}
        <motion.button
          className="
            flex items-center justify-center
            w-24
            py-2.5
            bg-blue-500
            text-white
            text-sm
            rounded-md
            cursor-pointer
            shadow-[0_4px_10px_rgba(0,0,0,0.2)]
            transition-all
            hover:bg-blue-600
          "
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setShowLogin(true)}
        >
          Login
        </motion.button>

      </motion.nav>


      {/* ================= HERO SECTION ================= */}
      <section
        className="
          relative
          pb-14
          pt-28
          overflow-hidden
          bg-[#F8F9FA]
        "
      >

        {/* Background Glow */}
        <div
          className="
            left-1/2
            -translate-x-1/2
            w-auto
            h-[900px]
            rounded-full
            bg-black/[0.04]
            blur-[90px]
            pointer-events-none
          "
        />

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.05,
            }}
            className="
              inline-flex
              items-center
              px-3
              py-1.5
              rounded-full
              border
              border-black/15
              bg-black/5
              text-black/70
              text-xs
              font-medium
              mb-5
            "
          >
            Multi Agent Interview Platform
          </motion.div>


          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.12,
            }}
            className="
              text-3xl
              md:text-5xl
              font-extrabold
              leading-[1.1]
              tracking-tight
              mb-5
              text-[#0A0A0A]
            "
          >
            Job Interview
            <br />

            <span className="text-black/30">
              Don't Have to Suck
            </span>

            <br />

            Anymore!
          </motion.h1>


          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.2,
            }}
            className="
              max-w-md
              mx-auto
              mb-7
              text-sm
              leading-relaxed
              text-black/45
            "
          >
            PrepGuide is an innovative AI-powered interview
            preparation platform designed to help job seekers
            excel in their interviews.
          </motion.p>


          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.28,
            }}
          >

            <motion.button
              onClick={() => setShowLogin(true)}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 36px rgba(0,0,0,0.18)",
              }}
              whileTap={{ scale: 0.97 }}
              className="
                relative
                overflow-hidden
                px-5
                py-2.5
                rounded-lg
                bg-[#0A0A0A]/90
                text-white
                text-xs
                font-bold
                cursor-pointer
                border
                border-white/10
                shadow-[0_8px_32px_rgba(0,0,0,0.3)]
              "
            >
              Get Started For Free

              <span
                className="
                  absolute
                  inset-0
                  rounded-lg
                  bg-gradient-to-br
                  from-white/[0.1]
                  via-transparent
                  to-transparent
                  pointer-events-none
                "
              />
            </motion.button>

          </motion.div>


          {/* Dashboard */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.3,
            }}
            whileHover={{
              y: -10,
              scale: 1.02,
            }}
            className="
              mt-10
              max-w-2xl
              mx-auto
              overflow-hidden
              rounded-lg
              shadow-[0_0_60px_rgba(0,0,0,0.08)]
            "
          >
            <img
              src={dashboard}
              alt="PrepGuide dashboard"
              className="block w-full h-auto object-cover"
            />
          </motion.div>

        </div>
      </section>


      {/* ================= AGENTS SECTION ================= */}
      <section className="w-full bg-white py-20">

        <div className="max-w-5xl mx-auto px-6">

          {/* Section Header */}
          <div className="text-center mb-12">

            {/* Badge */}
            <div
              className="
                inline-flex
                items-center
                px-3
                py-1.5
                rounded-full
                border
                border-black/15
                bg-black/5
                text-black/70
                text-xs
                font-medium
                mb-4
              "
            >
              AI Powered Agents
            </div>


            {/* Heading */}
            <h2
              className="
                text-2xl
                md:text-4xl
                font-extrabold
                tracking-tight
                text-[#0A0A0A]
              "
            >
              Specialized Agents

              <span className="block text-black/30">
                Every Interview Stage
              </span>
            </h2>


            {/* Description */}
            <p
              className="
                max-w-2xl
                mx-auto
                mt-4
                text-sm
                leading-relaxed
                text-black/40
              "
            >
              PrepGuide combines multiple AI agents that work
              together to help you build your resume, practice
              interviews, receive detailed feedback, and follow
              a personalized roadmap to land your dream job.
            </p>

          </div>


         {/* Agent Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

            {/* Resume Agent */}
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.08 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative overflow-hidden bg-[#0A0A0A]/90 backdrop-blur-2xl border border-white/10 rounded-2xl p-5 shadow-[0_8px_32px_rgba(0,0,0,0.25)] hover:shadow-[0_16px_48px_rgba(0,0,0,0.4)] hover:border-white/20 transition-all"
            >
                {/* Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent pointer-events-none" />

                {/* Glow */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">

                {/* Icon */}
                <div className="w-11 h-11 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center text-white text-lg mb-4 shadow-inner">
                    <FiFileText />
                </div>

                <h3 className="text-lg font-bold text-white">
                    Resume Agent
                </h3>

                <p className="mt-2 text-sm text-white/50 leading-relaxed">
                    Analyse your resume and identify skills and improvement areas.
                </p>

                </div>
            </motion.div>


            {/* Interview Agent */}
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.16 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative overflow-hidden bg-[#0A0A0A]/90 backdrop-blur-2xl border border-white/10 rounded-2xl p-5 shadow-[0_8px_32px_rgba(0,0,0,0.25)] hover:shadow-[0_16px_48px_rgba(0,0,0,0.4)] hover:border-white/20 transition-all"
            >
                {/* Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent pointer-events-none" />

                {/* Glow */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">

                {/* Icon */}
                <div className="w-11 h-11 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center text-white text-lg mb-4 shadow-inner">
                    <FiMic />
                </div>

                <h3 className="text-lg font-bold text-white">
                    Interview Agent
                </h3>

                <p className="mt-2 text-sm text-white/50 leading-relaxed">
                    Practice realistic AI-powered interviews tailored to your target role.
                </p>

                </div>
            </motion.div>


            {/* Feedback Agent */}
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.24 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative overflow-hidden bg-[#0A0A0A]/90 backdrop-blur-2xl border border-white/10 rounded-2xl p-5 shadow-[0_8px_32px_rgba(0,0,0,0.25)] hover:shadow-[0_16px_48px_rgba(0,0,0,0.4)] hover:border-white/20 transition-all"
            >
                {/* Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent pointer-events-none" />

                {/* Glow */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">

                {/* Icon */}
                <div className="w-11 h-11 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center text-white text-lg mb-4 shadow-inner">
                    <FiBarChart2 />
                </div>

                <h3 className="text-lg font-bold text-white">
                    Feedback Agent
                </h3>

                <p className="mt-2 text-sm text-white/50 leading-relaxed">
                    Receive detailed feedback and personalised recommendations.
                </p>

                </div>
            </motion.div>


            {/* Roadmap Agent */}
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.32 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative overflow-hidden bg-[#0A0A0A]/90 backdrop-blur-2xl border border-white/10 rounded-2xl p-5 shadow-[0_8px_32px_rgba(0,0,0,0.25)] hover:shadow-[0_16px_48px_rgba(0,0,0,0.4)] hover:border-white/20 transition-all"
            >
                {/* Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent pointer-events-none" />

                {/* Glow */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">

                {/* Icon */}
                <div className="w-11 h-11 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center text-white text-lg mb-4 shadow-inner">
                    <FiMap />
                </div>

                <h3 className="text-lg font-bold text-white">
                    Roadmap Agent
                </h3>

                <p className="mt-2 text-sm text-white/50 leading-relaxed">
                    Follow a personalised roadmap designed for your career goals.
                </p>

                </div>
            </motion.div>
            </div>
            </div>
      </section>


      {/* ================= LOGIN MODAL ================= */}
      {showLogin && (
        <LoginModel
          onClose={() => setShowLogin(false)}
          setUser={setUser}
        />
      )}
      <footer className='border-t border-black/7 py-6 text-center bg-white'>
  <div className='flex items-center justify-center gap-2 mb-1.5'>
    <div className='w-5 h-5 rounded-md bg-[#0A0A0A] flex items-center justify-center'>
      <GiArtificialHive size={11} color='white'/>
    </div>
    <span className='font-bold text-xs text-[#0A0A0A]/70'>PrepGuide by Pradip Adhikary</span>
  </div>
  <div className='text-black/50 text-xs'>
    &copy; {new Date().getFullYear()} PrepGuide - All rights reserved
  </div>
</footer>

    </div>
  );
};

export default Home;