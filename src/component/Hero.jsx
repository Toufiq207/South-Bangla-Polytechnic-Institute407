
import React from "react";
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
} from "react-icons/fi";

import { Departmetcard } from "./Departmetcard";
import { motion } from "motion/react";
import Heading from "../component/Heading"
const Hero = () => {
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

  return (
    <>
      {/* HERO SECTION */}
      <section id="home" className="overflow-hidden bg-white">
        <Container>
          <div className="grid min-h-[600px] items-center gap-12 py-16 lg:grid-cols-2">

            {/* LEFT CONTENT */}
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-600">
                <FaGraduationCap />
                <span>Welcome to SBPI</span>
              </div>

              <h1 className="text-4xl font-bold leading-tight text-gray-900 md:text-5xl lg:text-6xl">
                Build Your Future With
                <span className="text-cyan-500">
                  {" "}Professional Skills
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-7 text-gray-500">
                Learn practical skills from experienced instructors and
                prepare yourself for a successful career.
              </p>

              {/* BUTTONS */}
              <div className="mt-8 flex flex-wrap gap-4">
                <Button>
                  Explore Courses
                  <FaArrowRight className="ml-2" />
                </Button>

                <button className="flex items-center gap-2 rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition-all duration-300 hover:border-cyan-500 hover:bg-cyan-50 hover:text-cyan-600">
                  <IoSearchOutline />
                  Find Courses
                </button>
              </div>

              {/* FEATURES */}
              <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {features.map((item, index) => (
                  <div
                    key={index}
                    className="group flex cursor-pointer items-center gap-3 rounded-xl p-3 transition-all duration-300 hover:bg-cyan-50"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-50 text-xl text-cyan-600 transition-all duration-300 group-hover:scale-110 group-hover:bg-cyan-500 group-hover:text-white">
                      {item.icon}
                    </div>

                    <h4 className="text-sm font-semibold text-gray-700 transition-all duration-300 group-hover:text-cyan-600">
                      {item.title}
                    </h4>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT CONTENT */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">

                <div className="space-y-4 pt-10">
                  <div className="h-52 overflow-hidden rounded-3xl">
                    <img
                      src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
                      alt="Students learning"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                  </div>

                  <div className="h-64 overflow-hidden rounded-3xl">
                    <img
                      src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
                      alt="Online education"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="h-64 overflow-hidden rounded-3xl">
                    <img
                      src="https://images.unsplash.com/photo-1523240795612-9a054b0db644"
                      alt="Students studying"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                  </div>

                  <div className="h-52 overflow-hidden rounded-3xl">
                    <img
                      src="https://images.unsplash.com/photo-1516321497487-e288fb19713f"
                      alt="Professional training"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                  </div>
                </div>

              </div>

              {/* FLOATING CARD */}
              <div className="absolute -left-5 top-1/2 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-2xl text-cyan-500">
                  <FiAward />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gray-800">
                    100%
                  </h3>
                  <p className="text-xs text-gray-500">
                    Quality Training
                  </p>
                </div>
              </div>
            </div>

          </div>
        </Container>
      </section>

      {/* DEPARTMENT SECTION */}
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

      
        <div className="mt-10 overflow-hidden">

          <motion.div
            className="flex w-max"
            initial={{ x: "0%" }}
            animate={{ x: "-50%" }}
            transition={{
              duration: 25,
              ease: "linear",
              repeat: Infinity,
              repeatType: "loop",
            }}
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
