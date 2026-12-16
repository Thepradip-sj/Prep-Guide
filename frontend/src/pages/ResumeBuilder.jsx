import React from 'react';
import ResumeForm from '../components/resume/ResumeForm.jsx';
import initialData from '../components/resume/initialData.js';
import { useState } from 'react';
import {useNavigate} from "react-router-dom";
import {FiEye} from "react-icons/fi";

const STEPS = [
    { step: 1, title: "Personal Information", subtitle: "Your basic contact details" },
    { step: 2, title: "Professional Summary", subtitle: "A quick intro about yourself" },
    { step: 3, title: "Skills", subtitle: "Your technical skills" },
    { step: 4, title: "Work Experience", subtitle: "Your past jobs & internships" },
    { step: 5, title: "Projects", subtitle: "Projects you have built" },
    { step: 6, title: "Education", subtitle: "Your academic background" },
];

const TOTAL_STEPS = STEPS.length;

const ResumeBuilder = ({user,setUser}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [data, setData] = useState(initialData);
   const progressPct=((currentStep) / (TOTAL_STEPS)) * 100;
  const Navbar = ({ label }) => {
  const navigate = useNavigate();
 

  return (
    <nav className="sticky top-0 z-20 border-b border-black/8 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-12 max-w-7xl items-center justify-between px-3 sm:h-14">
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
        <div >
         <FiEye classname="cursor-pointer p-2 border border-black/20 rounded-md" size={15}/>
         </div>
      </div>
    </nav>
  );
};

  return (
    <div className="h-screen w-full mx-auto">
      <Navbar label="Resume Builder" />
       
      {/* main container */}

        <div className='flex-1 px-3 py-4 sm:px-6 sm:py-6'>
            <div className='mx-auto w-full max-w-2xl'>
                <div className='mb-4'>
                    <div className='flex items-center justify-between mb-1.5'>
                        <p className='text-[18px] text-black/60 font-medium'>
                            STEP {currentStep} OF {TOTAL_STEPS}
                        </p>
                        <p className='hidden text-[10px] text-black/60 sm:block'>
                            {Math.round(progressPct)}% complete
                        </p>
                    </div>

                    <div className='w-full h-1 bg-black/8 rounded-full overflow-hidden'>
                        <div className='h-full bg-[#0ABA0A] rounded-full transition-all duration-300' style={{width: `${progressPct}%` }} />
                    </div>

                    <div className='mt-3'>
                        <h2></h2>
                        <p></p>
                    </div>
                </div>
            </div>
        </div>
        
      {/* <ResumeForm
        step={currentStep}
        data={data}
        setData={setData}
      /> */}
     </div>
  );
}

export default ResumeBuilder