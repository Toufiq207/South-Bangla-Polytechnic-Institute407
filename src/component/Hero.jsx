import React from "react";
import Container from "./Container";
import banner from "../assets/banner/bannerone.jpeg";
import Button from "./Button";

import { IoSearchOutline } from "react-icons/io5";
import { FaArrowRight, FaGraduationCap } from "react-icons/fa";
import { FiCheckCircle } from "react-icons/fi";
const Hero = () => {
  return (
    <section id="home">
      <div className="w-full min-h-[600px] flex items-center">

        <Container className="py-20">

          <div className="flex flex-col md:flex-row items-center gap-10">

            {/* Left Side */}
            <div className="w-full md:w-1/2">

              <h1 className="text-4xl md:text-5xl font-bold font-pop">
                Developing Technical Skills,
                <br />
                Creating Career Opportunities 2017
              </h1>

              <p className="text-lg md:text-xl leading-8 pt-4">
                Empowering students with practical skills and knowledge
                for a brighter future.
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap items-center gap-4 mt-7">

                <Button
                  text="Browse All Courses"
                  icon={<IoSearchOutline className="text-xl" />}
                  arrow={<FaArrowRight className="text-sm" />}
                  className="bg-gradient-to-r from-cyan-500 to-sky-500 text-white shadow-lg shadow-cyan-500/30"
                />

                <Button
                  text="Join Free Seminar"
                  icon={<FaGraduationCap className="text-xl text-sky-400" />}
                  className="bg-[#111827] text-white"
                />

              </div>

              {/* Feature Bar */}
<div className="mt-8 bg-white shadow-lg shadow-gray-200/50 rounded-2xl px-5 py-5 flex flex-wrap items-center justify-between gap-5">

  <div className="flex items-center gap-2">
    <FiCheckCircle className="text-cyan-500 text-lg" />
    <span className="text-gray-700 font-semibold text-sm md:text-base">
      100% Job Support
    </span>
  </div>

  <div className="flex items-center gap-2">
    <FiCheckCircle className="text-cyan-500 text-lg" />
    <span className="text-gray-700 font-semibold text-sm md:text-base">
      Live & Offline
    </span>
  </div>

  <div className="flex items-center gap-2">
    <FiCheckCircle className="text-cyan-500 text-lg" />
    <span className="text-gray-700 font-semibold text-sm md:text-base">
      Govt Certified
    </span>
  </div>

</div>

            </div>

            {/* Right Side */}
            <div className="w-full md:w-1/2">

              <img
                src={banner}
                alt="Southbangla Polytechnic Institute"
                className="w-full h-[350px] md:h-[420px] object-cover rounded-xl shadow-lg"
              />

            </div>

          </div>

        </Container>

      </div>
    </section>
  );
};

export default Hero;