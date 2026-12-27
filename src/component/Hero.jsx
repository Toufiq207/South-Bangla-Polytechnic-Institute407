
import React from "react";
import Container from "./Container";
import Button from "./Button";

import { IoSearchOutline } from "react-icons/io5";
import { FaArrowRight, FaGraduationCap } from "react-icons/fa";
import {
  FiAward,
  FiBookOpen,
  
  FiTrendingUp,
  FiUsers,
  FiMonitor,
  FiShield,
  FiDollarSign,
  FiCode,
  FiPenTool,
  FiDatabase,
  FiSmartphone,
} from "react-icons/fi";
import { Departmetcard } from "./Departmetcard";





const Hero = () => {
  return (
   <div>
     <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-white to-cyan-50 border-b border-black"
    >
      <Container className="py-16 md:py-24">

        <div className="flex flex-col lg:flex-row items-center gap-14">

          {/* LEFT CONTENT */}
          <div className="w-full lg:w-1/2">

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-100 text-cyan-700 text-sm font-semibold mb-6">
              <FaGraduationCap />
              <span>Building Skills & Innovation,Shaping Tomorrow With SBPI</span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-[58px] font-bold font-pop leading-tight text-gray-900">
              Developing Technical Skills,
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">
                Creating Career Opportunities
              </span>
            </h1>

            <p className="text-base md:text-lg leading-8 text-gray-600 pt-6 max-w-xl">
              Empowering students with practical skills, expert guidance
              and industry-focused training for a brighter future.
            </p>

            {/* BUTTONS */}
            <div className="flex flex-wrap items-center gap-4 mt-8">

              <Button
                text="Browse All Courses"
                icon={<IoSearchOutline className="text-xl" />}
                arrow={<FaArrowRight className="text-sm" />}
                className="bg-gradient-to-r from-cyan-500 to-sky-500 text-white shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 transition-all"
              />

              <Button
                text="Admission from filop"
                icon={<FaGraduationCap className="text-xl text-sky-400" />}
                className="bg-[#111827] text-white hover:bg-gray-800 transition-all"
              />

            </div>

            {/* FEATURES */}
            {/* FEATURES */}
<div className="mt-10 bg-white rounded-2xl shadow-lg shadow-gray-200/60 border border-gray-100 p-5">

  <div className="grid grid-cols-2 gap-x-4 gap-y-5">

    {[
      {
        title: "100% Student Support",
        icon: <FiUsers />,
        color: "text-cyan-500",
        bg: "bg-cyan-50",
      },
      {
        title: "Live & Offline Classes",
        icon: <FiMonitor />,
        color: "text-blue-500",
        bg: "bg-blue-50",
      },
      {
        title: "Government Certified",
        icon: <FiShield />,
        color: "text-emerald-500",
        bg: "bg-emerald-50",
      },
      {
        title: "100% Stipend",
        icon: <FiDollarSign />,
        color: "text-amber-500",
        bg: "bg-amber-50",
      },
    ].map((item, index) => (
     <div
  key={index}
  className="group flex items-center gap-3 cursor-pointer p-3 rounded-xl hover:bg-cyan-50 transition-all duration-300"
>
  <div
    className={`w-9 h-9 min-w-9 rounded-xl ${item.bg} ${item.color} flex items-center justify-center text-xl group-hover:scale-110 transition-all duration-300`}
  >
    {item.icon}
  </div>

  <span className="text-gray-700 font-semibold text-sm leading-5 group-hover:text-cyan-600 transition-colors duration-300">
    {item.title}
  </span>
</div>
    ))}

  </div>
</div>

          </div>

          {/* RIGHT CONTENT */}
          <div className="w-full lg:w-1/2 flex justify-center">

            <div className="relative w-full max-w-[540px] h-[420px] sm:h-[480px]">

              {/* MAIN IMAGE FRAME */}
              <div className="absolute top-[7%] left-[4%] w-[59%] h-[51%] rounded-[32px] overflow-hidden border-[6px] border-white shadow-xl bg-gradient-to-br from-cyan-100 to-sky-200">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900"
                  alt="Students learning together"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* TOP RIGHT CIRCLE */}
              <div className="absolute top-[1%] right-[3%] w-[39%] aspect-square rounded-full overflow-hidden border-[7px] border-white shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=700"
                  alt="Professional training"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* BOTTOM LEFT IMAGE */}
              <div className="absolute bottom-[8%] left-[1%] w-[44%] h-[31%] rounded-[30px] overflow-hidden border-[5px] border-white shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700"
                  alt="Online learning"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* BOTTOM RIGHT HEXAGON */}
              <div
                className="absolute bottom-[3%] right-[3%] w-[44%] h-[43%] overflow-hidden shadow-xl"
                style={{
                  clipPath:
                    "polygon(0 15%, 100% 0, 100% 76%, 50% 100%, 0 76%)",
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=700"
                  alt="Team collaboration"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* PLACEMENT RATE CARD */}
              <div className="absolute top-[45%] left-[39%] z-30 bg-white rounded-2xl shadow-2xl px-4 py-3 flex items-center gap-3 border border-gray-100">

                <div className="w-11 h-11 rounded-xl bg-emerald-100 flex items-center justify-center">
                  <FiTrendingUp className="text-emerald-500 text-2xl" />
                </div>

                <div>
                  <h3 className="text-gray-900 font-bold text-xl leading-5">
                    78%
                  </h3>
                  <p className="text-gray-500 text-xs whitespace-nowrap mt-1">
                    Placement Rate
                  </p>
                </div>

              </div>

              {/* LIVE MENTORSHIP */}
              <div className="absolute top-[50%] left-[-2%] z-30">

                <div className="w-12 h-12 rounded-2xl bg-sky-500 border-4 border-white shadow-lg rotate-12 flex items-center justify-center">
                  <FiBookOpen className="text-white text-2xl" />
                </div>

                <span className="absolute left-7 top-10 bg-sky-500 text-white text-[10px] font-bold px-3 py-1.5 rounded-md whitespace-nowrap shadow-lg">
                  Live Mentorship
                </span>

              </div>

              {/* AWARD ICON */}
              <div className="absolute top-[46%] right-[-1%] z-30 w-12 h-12 rounded-full bg-amber-400 border-4 border-white shadow-lg flex items-center justify-center">
                <FiAward className="text-white text-xl" />
              </div>

              {/* DECORATIVE CIRCLE */}
              <div className="absolute top-[25%] left-[70%] w-5 h-5 rounded-full bg-cyan-400 blur-[1px]" />

              <div className="absolute bottom-[2%] left-[53%] w-4 h-4 rounded-full bg-amber-400" />

            </div>

          </div>

        </div>

      </Container>

      
    </section>
     <div className="flex flex-wrap justify-center gap-5 py-10">

  <Departmetcard
    dep="Web Development"
    para="Learn Web Development"
    icon={<FiCode/>}
  />

  <Departmetcard
    dep="Graphic Design"
    para="Creative Design Skills"
    icon={<FiPenTool/>}
  />

  <Departmetcard
    dep="Digital Marketing"
    para="Digital Marketing Skills"
    icon={<FiTrendingUp />}
  />

  <Departmetcard
    dep="Computer Office"
    para="Office Application Training"
    icon={<FiMonitor />}
  />

  <Departmetcard
    dep="Database Management"
    para="Learn Database Skills"
    icon={<FiDatabase />}
  />

  <Departmetcard
    dep="App Development"
    para="Mobile App Development"
    icon={<FiSmartphone/>}
  />

</div>
   </div>
  );
};

export default Hero;
