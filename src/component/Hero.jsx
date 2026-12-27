
import React, { useEffect, useRef } from "react";
import Container from "./Container";
import Button from "./Button";

import { IoSearchOutline } from "react-icons/io5";
import { FaArrowRight, FaGraduationCap } from "react-icons/fa";



import {
  FiAward,
  FiTrendingUp,
  FiUsers,
  FiMonitor,
  FiShield,
  FiDollarSign,
  FiCode,
  FiPenTool,
  FiDatabase,
  FiSmartphone,
  FiBookOpen,
} from "react-icons/fi";

import { Departmetcard } from "./Departmetcard";
import { motion, useAnimate } from "motion/react";

const Hero = () => {
  // DEPARTMENT SLIDER ANIMATION
  const [scope, animate] = useAnimate();
  const animationRef = useRef(null);

  useEffect(() => {
    animationRef.current = animate(
      scope.current,
      { x: ["0%", "-50%"] },
      {
        duration: 25,
        ease: "linear",
        repeat: Infinity,
        repeatType: "loop",
      }
    );

    return () => {
      animationRef.current?.stop();
    };
  }, [animate, scope]);

  // FEATURES
  const features = [
    {
      title: "100% Student Support",
      icon: <FiUsers />,
    },
    {
      title: "Live & Offline Classes",
      icon: <FiMonitor />,
    },
    {
      title: "Government Certified",
      icon: <FiShield />,
    },
    {
      title: "100% Stipend",
      icon: <FiDollarSign />,
    },
  ];

  // DEPARTMENTS
  const departments = [
    {
      dep: "Web Development",
      para: "Learn Web Development",
      icon: <FiCode />,
    },
    {
      dep: "Graphic Design",
      para: "Creative Design Skills",
      icon: <FiPenTool />,
    },
    {
      dep: "Digital Marketing",
      para: "Digital Marketing Skills",
      icon: <FiTrendingUp />,
    },
    {
      dep: "Computer Office",
      para: "Office Application Training",
      icon: <FiMonitor />,
    },
    {
      dep: "Database Management",
      para: "Learn Database Skills",
      icon: <FiDatabase />,
    },
    {
      dep: "App Development",
      para: "Mobile App Development",
      icon: <FiSmartphone />,
    },
  ];

  {/* TYPEWRITER DESCRIPTION */}
const description =
  "Build your future with quality technical education, practical training, and industry-focused skills. Learn from experienced instructors, develop real-world expertise, and prepare confidently for your professional career.";

  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section id="home" className="overflow-hidden bg-white">
        <Container>
          <div className="grid min-h-[600px] items-center gap-12 py-16 lg:grid-cols-2">

            {/* LEFT CONTENT */}
            <div>
              {/* WELCOME BADGE */}
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-600">
                <FaGraduationCap />
                <span>Building
Skills & Innovation,
Shaping Tomorrow SBPI</span>
              </div>

             {/* ANIMATED HEADING */}
<motion.h1
  className="text-4xl font-bold leading-tight text-gray-900 md:text-5xl lg:text-6xl"
  initial="hidden"
  animate="visible"
  variants={{
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.4,
      },
    },
  }}
>
  {[
    "Developing",
    "Technical",
    "Skills,",
    "Creating",
    "Career",
    "Opportunities",
    "2017",
  ].map((word, index) => (
    <motion.span
      key={index}
      className={`inline-block mr-2 ${
        index === 3 || index === 4
          ? "text-cyan-500"
          : "text-gray-900"
      }`}
      initial={{ opacity: 0, y: 30 }}
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.5,
            ease: "easeOut",
          },
        },
      }}
    >
      {word}
    </motion.span>
  ))}
</motion.h1>

              {/* DESCRIPTION */}
             {/* ANIMATED DESCRIPTION */}
<motion.p
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    duration: 0.8,
    delay: 3.2,
    ease: "easeOut",
  }}
  className="mt-6 max-w-xl rounded-2xl bg-[#081329] p-4 text-base leading-7 text-white shadow-xl shadow-cyan-900/30"
>
  {description.split("").map((letter, index) => (
    <motion.span
      key={index}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        delay: 4 + index * 0.025,
        duration: 0.02,
      }}
    >
      {letter}
    </motion.span>
  ))}
</motion.p>
              {/* BUTTONS */}
        {/* ANIMATED BUTTONS */}
<motion.div
  initial="hidden"
  animate="visible"
  variants={{
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.3,
        delayChildren: 2,
      },
    },
  }}
  className="mt-8 flex flex-wrap items-center gap-4"
>
  {/* First Button */}
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 30, scale: 0.9 },
      visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.6, ease: "easeOut" },
      },
    }}
  >
    <Button
      text="Browse All Courses"
      icon={<IoSearchOutline size={18} />}
      arrow={<FaArrowRight size={13} />}
      variant="primary"
    />
  </motion.div>

  {/* Second Button */}
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 30, scale: 0.9 },
      visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.6, ease: "easeOut" },
      },
    }}
  >
    <Button
      text="Admission From Film"
      icon={<FaGraduationCap size={17} />}
      variant="secondary"
    />
  </motion.div>
</motion.div>

              {/* FEATURES */}
             {/* ANIMATED FEATURES */}
<motion.div
  initial="hidden"
  animate="visible"
  variants={{
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.3,
        delayChildren: 4,
      },
    },
  }}
  className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2"
>
  {features.map((item, index) => (
    <motion.div
      key={index}
      variants={{
        hidden: {
          opacity: 0,
          y: 30,
        },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.6,
            ease: "easeOut",
          },
        },
      }}
      className="group flex cursor-pointer items-center gap-3 rounded-xl p-3 transition-all duration-300 hover:bg-cyan-50"
    >
      {/* ICON */}
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-50 text-xl text-cyan-600 transition-all duration-300 group-hover:scale-110 group-hover:bg-cyan-500 group-hover:text-white">
        {item.icon}
      </div>

      {/* TITLE */}
      <h4 className="text-sm font-semibold text-gray-700 transition-all duration-300 group-hover:text-cyan-600">
        {item.title}
      </h4>
    </motion.div>
  ))}
</motion.div>
            </div>

            {/* ================= RIGHT IMAGE COLLAGE ================= */}
            <div className="relative mx-auto w-full max-w-[520px]">
              <div className="relative h-[380px] w-full sm:h-[430px] lg:h-[480px]">

                {/* MAIN CLASSROOM IMAGE */}
                <div className="absolute left-[4%] top-[7%] z-10 h-[200px] w-[62%] overflow-hidden rounded-[25px] shadow-lg sm:h-[245px] sm:rounded-[30px]">
                  <img
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
                    alt="Students learning in classroom"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>

                {/* TOP RIGHT CIRCLE IMAGE */}
                <div className="absolute right-[2%] top-[4%] z-20 h-[135px] w-[135px] overflow-hidden rounded-full border-[4px] border-white shadow-lg sm:h-[175px] sm:w-[175px] sm:border-[5px]">
                  <img
                    src="https://images.unsplash.com/photo-1523240795612-9a054b0db644"
                    alt="Student group"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>

                {/* BOTTOM LEFT IMAGE */}
                <div className="absolute bottom-[7%] left-[1%] z-20 h-[115px] w-[47%] overflow-hidden rounded-[25px] shadow-lg sm:h-[145px] sm:rounded-[35px]">
                  <img
                    src="https://images.unsplash.com/photo-1523580494863-6f3031224c94"
                    alt="Graduation ceremony"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>

                {/* BOTTOM RIGHT HEXAGON IMAGE */}
                <div
                  className="absolute bottom-[2%] right-[2%] z-10 h-[150px] w-[47%] overflow-hidden shadow-lg sm:h-[195px]"
                  style={{
                    clipPath:
                      "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                  }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846"
                    alt="Professional achievement"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>

                {/* PLACEMENT RATE CARD */}
                <div className="absolute left-[40%] top-[46%] z-30 flex items-center gap-2 rounded-xl bg-white p-2 shadow-xl sm:gap-3 sm:rounded-2xl sm:p-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-lg text-emerald-500 sm:h-11 sm:w-11 sm:rounded-xl sm:text-xl">
                    <FiTrendingUp />
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-gray-800 sm:text-lg">
                      78%
                    </h3>
                    <p className="text-[10px] font-medium text-gray-500 sm:text-xs">
                      Placement Rate
                    </p>
                  </div>
                </div>

                {/* BLUE BOOK ICON */}
                <div className="absolute left-0 top-[43%] z-40 flex h-10 w-10 rotate-12 items-center justify-center rounded-xl border-[3px] border-white bg-blue-500 text-xl text-white shadow-lg transition-all duration-300 hover:rotate-0 hover:scale-110 sm:h-12 sm:w-12 sm:text-2xl">
                  <FiBookOpen />
                </div>

                {/* LIVE MENTORSHIP LABEL */}
                <div className="absolute left-[6%] top-[55%] z-30 rounded-full bg-sky-500 px-2 py-1 text-[9px] font-bold text-white shadow-md sm:px-3 sm:text-[10px]">
                  Live Mentorship
                </div>

                {/* YELLOW AWARD ICON */}
                <div className="absolute right-0 top-[48%] z-40 flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-white bg-amber-400 text-lg text-white shadow-lg transition-transform duration-300 hover:scale-110 sm:h-12 sm:w-12 sm:text-xl">
                  <FiAward />
                </div>

              </div>
            </div>

          </div>
        </Container>
      </section>

      {/* ================= DEPARTMENT SECTION ================= */}
      <section className="overflow-hidden bg-gray-50 py-10">

        <Container>
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">
              Explore Our Departments
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Choose your department and build your career.
            </p>
          </div>
        </Container>

        {/* ANIMATED DEPARTMENT CARDS */}
        <div className="mt-10 overflow-hidden">

          <motion.div
            ref={scope}
            className="flex w-max"
            onHoverStart={() => animationRef.current?.pause()}
            onHoverEnd={() => animationRef.current?.play()}
          >
            {/* FIRST ANIMATED SET */}
            <div className="flex shrink-0 gap-5 px-2">
              {departments.map((item, index) => (
                <Departmetcard
                  key={index}
                  dep={item.dep}
                  para={item.para}
                  icon={item.icon}
                />
              ))}
            </div>

            {/* DUPLICATE SET */}
            <div
              className="flex shrink-0 gap-5 px-2"
              aria-hidden="true"
            >
              {departments.map((item, index) => (
                <Departmetcard
                  key={`duplicate-${index}`}
                  dep={item.dep}
                  para={item.para}
                  icon={item.icon}
                />
              ))}
            </div>

          </motion.div>

        </div>
      </section>
    </>
  );
};

export default Hero;
