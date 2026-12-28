
import React, { useEffect, useRef } from "react";

import {
  motion,
  useAnimate,
  useMotionValue,
  useTransform,
  animate,
} from "motion/react";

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
  FiCpu,
  FiLayers,
  FiZap,
} from "react-icons/fi";

import { Departmetcard } from "./Departmetcard";

// =====================================
// ANIMATED COUNTER COMPONENT
// =====================================

const AnimatedCounter = ({ delay = 0 }) => {
  const count = useMotionValue(0);

  const rounded = useTransform(count, (value) =>
    Math.round(value)
  );

  useEffect(() => {
    const controls = animate(count, 100, {
      duration: 2.5,
      delay,
      ease: "easeOut",
    });

    return () => controls.stop();
  }, [count, delay]);

  return <motion.span>{rounded}</motion.span>;
};

// =====================================
// HERO COMPONENT
// =====================================

const Hero = () => {

  // DEPARTMENT SLIDER ANIMATION
  const [scope, animateSlider] = useAnimate();

  const animationRef = useRef(null);

  useEffect(() => {
    animationRef.current = animateSlider(
      scope.current,
      {
        x: ["0%", "-50%"],
      },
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
  }, [animateSlider, scope]);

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
    dep: "Computer Technology",
    para: "Computer Engineering & Technology",
    icon: <FiCpu />,
  },
  {
    dep: "Civil Technology",
    para: "Civil Engineering & Construction",
    icon: <FiLayers />,
  },
  {
    dep: "Electrical Technology",
    para: "Electrical Engineering & Technology",
    icon: <FiZap />,
  },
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
  
const departmentTitle = "Explore Our Departments";
  // DESCRIPTION
  const description =
    "Build your future with quality technical education, practical training, and industry-focused skills. Learn from experienced instructors, develop real-world expertise, and prepare confidently for your professional career.";

  return (
    <>
      {/* =================================
          HERO SECTION
      ================================= */}

      <section
        id="home"
        className="overflow-hidden bg-white"
      >
        <Container>

          <div className="grid min-h-[600px] items-center gap-12 py-16 lg:grid-cols-2">

            {/* =================================
                LEFT CONTENT
            ================================= */}

            <div>

              {/* WELCOME BADGE */}

              <motion.div
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.7,
                }}
                className="mb-6 inline-flex items-center gap-2 rounded-full bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-600"
              >
                <FaGraduationCap />

                <span>
                  Building Skills & Innovation,
                  Shaping Tomorrow SBPI
                </span>
              </motion.div>

              {/* ANIMATED HEADING */}

              <motion.h1
                className="text-4xl font-bold leading-tight text-gray-900 md:text-5xl lg:text-6xl"
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.35,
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
                    className={`mr-2 inline-block ${
                      index === 3 || index === 4
                        ? "text-cyan-500"
                        : "text-gray-900"
                    }`}
                    variants={{
                      hidden: {
                        opacity: 0,
                        y: 35,
                        filter: "blur(8px)",
                      },
                      visible: {
                        opacity: 1,
                        y: 0,
                        filter: "blur(0px)",
                        transition: {
                          duration: 0.7,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      },
                    }}
                  >
                    {word}
                  </motion.span>
                ))}
              </motion.h1>

              {/* ANIMATED DESCRIPTION */}

              <motion.p
                initial={{
                  opacity: 0,
                  y: 25,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.8,
                  delay: 2.8,
                  ease: "easeOut",
                }}
                className="mt-6 max-w-xl rounded-2xl bg-[#081329] p-4 text-base leading-7 text-white shadow-xl shadow-cyan-900/30"
              >
                {description.split("").map((letter, index) => (
                  <motion.span
                    key={index}
                    initial={{
                      opacity: 0,
                    }}
                    animate={{
                      opacity: 1,
                    }}
                    transition={{
                      delay: 3.2 + index * 0.018,
                      duration: 0.15,
                    }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </motion.p>

              {/* ANIMATED BUTTONS */}

              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.25,
                      delayChildren: 2.5,
                    },
                  },
                }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >

                {/* FIRST BUTTON */}

                <motion.div
                  variants={{
                    hidden: {
                      opacity: 0,
                      y: 30,
                      scale: 0.9,
                    },
                    visible: {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      transition: {
                        duration: 0.7,
                        ease: "easeOut",
                      },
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

                {/* SECOND BUTTON */}

                <motion.div
                  variants={{
                    hidden: {
                      opacity: 0,
                      y: 30,
                      scale: 0.9,
                    },
                    visible: {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      transition: {
                        duration: 0.7,
                        ease: "easeOut",
                      },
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

              {/* ANIMATED FEATURES */}

              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.25,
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
                        x: -25,
                      },
                      visible: {
                        opacity: 1,
                        x: 0,
                        transition: {
                          duration: 0.6,
                          ease: "easeOut",
                        },
                      },
                    }}
                    className="group flex cursor-pointer items-center gap-3 rounded-xl p-3 transition-all duration-300 hover:bg-cyan-50"
                  >

                    {/* ICON */}

                    <motion.div
                      whileHover={{
                        scale: 1.15,
                        rotate: 8,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                      }}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-50 text-xl text-cyan-600 transition-all duration-300 group-hover:bg-cyan-500 group-hover:text-white"
                    >
                      {item.icon}
                    </motion.div>

                    {/* FEATURE TITLE */}

                    <h4 className="text-sm font-semibold text-gray-700 transition-colors duration-300 group-hover:text-cyan-600">

                      {index === 0 || index === 3 ? (
                        <>
                          <motion.span className="font-bold text-cyan-600">
                            <AnimatedCounter
                              delay={index === 0 ? 4.5 : 5.3}
                            />
                            %
                          </motion.span>

                          {item.title.replace("100%", "")}
                        </>
                      ) : (
                        item.title.split("").map((letter, letterIndex) => (
                          <motion.span
                            key={letterIndex}
                            initial={{
                              opacity: 0,
                            }}
                            animate={{
                              opacity: 1,
                            }}
                            transition={{
                              delay:
                                5 +
                                index * 0.5 +
                                letterIndex * 0.025,
                              duration: 0.15,
                            }}
                            className="inline-block"
                          >
                            {letter === " " ? "\u00A0" : letter}
                          </motion.span>
                        ))
                      )}

                    </h4>

                  </motion.div>
                ))}

              </motion.div>

            </div>

            {/* =================================
                RIGHT IMAGE COLLAGE
            ================================= */}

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

      {/* =================================
          DEPARTMENT SECTION
      ================================= */}

      <section className="overflow-hidden bg-gray-50 py-10">

        <Container>

          <div className="mb-8 text-center">

           <motion.h2
  className="text-2xl font-bold text-gray-900 md:text-3xl"
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  variants={{
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.10,
      },
    },
  }}
>
  {departmentTitle.split("").map((letter, index) => (
    <motion.span
      key={index}
      variants={{
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
      }}
    >
      {letter === " " ? "\u00A0" : letter}
    </motion.span>
  ))}
</motion.h2>

           <motion.p
  className="mt-2 text-sm text-gray-500"
  initial={{ opacity: 0, y: 25 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{
    duration: 0.8,
    delay: 0.5,
    ease: "easeOut",
  }}
>
  Choose your department and build your career.
</motion.p>

          </div>

        </Container>

        {/* DEPARTMENT SLIDER */}

        <div className="mt-10 overflow-hidden">

          <motion.div
            ref={scope}
            className="flex w-max"
            onHoverStart={() => animationRef.current?.pause()}
            onHoverEnd={() => animationRef.current?.play()}
          >

            {/* FIRST SET */}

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
