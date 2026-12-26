import React from "react";
import Container from "./Container";
import banner from "../assets/banner/bannerone.jpeg";

const Hero = () => {
  return (
    <section id="home">
      <div className="w-full min-h-[600px] flex items-center">

        <Container className="py-20">

          <div className="flex flex-col md:flex-row items-center gap-10">

            {/* Left Side */}
            <div className="w-full md:w-1/2">

              <h1 className="text-4xl md:text-5xl font-bold font-pop">
                Southbangla
                <span className="text-blue-500"> Polytechnic </span>
                <br />
                <span className="text-yellow-400">Institute</span>
              </h1>

              <p className="text-lg md:text-xl font-normal font-pop leading-8 pt-4">
                Empowering students with practical skills and knowledge
                for a brighter future.
              </p>

              <div className="flex gap-4 mt-7">
                <a
                  href="#courses"
                  className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 duration-300"
                >
                  Explore Courses
                </a>

                <a
                  href="#contact"
                  className="border border-blue-600 text-blue-600 px-6 py-3 rounded-md hover:bg-blue-600 hover:text-white duration-300"
                >
                  Contact Us
                </a>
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