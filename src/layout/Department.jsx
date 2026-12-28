
import React, { useState } from "react";
import Container from "../component/Container";
import { motion } from "framer-motion";
import Depcart from "../component/Depcart";
import {
  FiCalendar,
  FiArrowRight,
  FiMonitor,
  FiWifi,
  FiLayers,
} from "react-icons/fi";

const Department = () => {
  const [activeTab, setActiveTab] = useState("All Batches");

  const tabs = [
    {
      name: "All Batches",
      count: 1,
      icon: <FiLayers />,
    },
    {
      name: "Offline / Campus",
      count: 1,
      icon: <FiMonitor />,
    },
    {
      name: "Live Online",
      count: 1,
      icon: <FiWifi />,
    },
  ];

  return (
    <section className="bg-[#eff8ff] py-10 md:py-12">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-6 border-b border-gray-200 pb-5 lg:flex-row lg:items-center"
        >
          {/* Left Content */}
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-sky-600">
              <FiCalendar className="text-xs" />
              Admissions Open
            </span>

            <h2 className="mt-3 text-2xl font-bold text-gray-900 md:text-3xl">
              Upcoming Training Batches
            </h2>

            <p className="mt-2 max-w-lg text-sm leading-6 text-gray-600">
              Book your seat for upcoming live online and classroom cohorts.
              Small batch sizes with direct mentorship from industry engineers.
            </p>
          </div>

          {/* Right Side Tabs */}
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:justify-end">
            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1 rounded-xl border border-gray-200 bg-gray-100/80 p-1">
              {tabs.map((tab) => (
                <button
                  key={tab.name}
                  onClick={() => setActiveTab(tab.name)}
                  className={`flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-[10px] font-semibold transition-all duration-300 sm:text-xs ${
                    activeTab === tab.name
                      ? "bg-white text-gray-900 shadow-sm"
                      : "text-gray-500 hover:bg-white hover:text-sky-600"
                  }`}
                >
                  {tab.name}

                  <span
                    className={`flex h-5 min-w-5 items-center justify-center rounded-md px-1 text-[10px] ${
                      activeTab === tab.name
                        ? "bg-sky-50 text-sky-600"
                        : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>

            {/* All Schedules */}
            <a
              href="#schedules"
              className="group inline-flex items-center gap-2 whitespace-nowrap text-xs font-bold text-sky-500 transition-colors duration-300 hover:text-sky-700"
            >
              All Schedules

              <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </motion.div>

         <Depcart/>
      </Container>
    </section>
  );
};

export default Department;
