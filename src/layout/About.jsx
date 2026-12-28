
import React from "react";
import Container from "../component/Container";
import { motion } from "framer-motion";

import {
  FiGlobe,
  FiBookOpen,
  FiUsers,
  FiAward,
  FiUserCheck,
  FiBriefcase,
  FiArrowRight,
  FiPhoneCall,
} from "react-icons/fi";

const stats = [
  {
    icon: <FiGlobe />,
    number: "9+",
    title: "Global Campuses & Hubs",
  },
  {
    icon: <FiAward />,
    number: "200+",
    title: "Academic Partner Institutions",
  },
  {
    icon: <FiUsers />,
    number: "40,000+",
    title: "Graduates & Working Alumni",
  },
  {
    icon: <FiBookOpen />,
    number: "60+",
    title: "Specialized Career Programs",
  },
  {
    icon: <FiUserCheck />,
    number: "300+",
    title: "Senior Industry Mentors",
  },
  {
    icon: <FiBriefcase />,
    number: "250+",
    title: "Hiring Enterprise Partners",
  },
];

const About = () => {
  return (
    <section className="bg-[#f8f9fc] py-12 md:py-16" id="about">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-7 lg:grid-cols-2 lg:gap-8"
        >
          {/* Left Side Images */}
          <div className="grid grid-cols-2 gap-3 md:gap-4">

            {/* First Image */}
            <div className="flex flex-col gap-3">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="overflow-hidden rounded-xl"
              >
                <img
                  src="/src/assets/banner/techone.jpg"
                  alt="Students learning technical skills"
                  className="h-[280px] w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-[320px] md:h-[360px] lg:h-[380px]"
                />
              </motion.div>

              {/* Hotline Button */}
              <a
                href="tel:+8801742390275"
                className="flex min-h-[55px] items-center justify-center gap-2 rounded-lg bg-sky-500 px-2 text-center text-xs font-semibold text-white transition-all duration-300 hover:bg-sky-600"
              >
                <FiPhoneCall className="shrink-0 text-base" />

                <span>
                  HOTLINE NUMBER
                  <br />
                  +8801742390275
                </span>
              </a>
            </div>

            {/* Second Image */}
            <div className="flex flex-col gap-3">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="overflow-hidden rounded-xl"
              >
                <img
                  src="/src/assets/banner/techtwo .jpg"
                  alt="Practical technical training session"
                  className="h-[280px] w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-[320px] md:h-[360px] lg:h-[380px]"
                />
              </motion.div>

              {/* Experience Card */}
              <div className="flex min-h-[55px] items-center justify-center gap-2 rounded-lg bg-[#111827] px-2 text-white">
                <span className="text-xl font-bold text-sky-400">
                  10+
                </span>

                <span className="text-[10px] font-medium leading-tight">
                  Years of Excellence
                  <br />
                  in Technical Skill Training
                </span>
              </div>
            </div>
          </div>

          {/* Right Side Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-sky-600">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-500"></span>
                About South Bangla Polytechnic
              </span>

              <h2 className="mt-3 text-2xl font-bold leading-tight text-gray-900 md:text-3xl">
                Building Technical Skills for a Smarter & Brighter Future
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                South Bangla Polytechnic Institute, established in 2017, is
                committed to providing quality technical and vocational
                education in Bangladesh. The institute offers government-
                certified courses, professional diploma programs, and
                practical, skill-based training to empower students with
                industry-relevant knowledge, technical expertise, and career
                opportunities for a successful future.
              </p>
            </motion.div>

            {/* Statistics */}
            <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5">
              {stats.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className="flex items-center gap-3"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gray-100 bg-white text-xl text-sky-500 shadow-sm">
                    {item.icon}
                  </div>

                  <div>
                    <h3 className="text-lg font-extrabold leading-tight text-sky-600 md:text-xl">
                      {item.number}
                    </h3>

                    <p className="mt-0.5 text-[10px] leading-tight text-gray-600 sm:text-xs">
                      {item.title}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Read More */}
            <motion.a
              href="#about"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="group mt-7 inline-flex items-center gap-2 text-xs font-bold text-sky-600 transition-colors hover:text-sky-800"
            >
              Read More About Our Story & Leadership

              <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </motion.a>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default About;
