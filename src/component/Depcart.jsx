
import React from "react";
import { motion } from "framer-motion";
import depdata from "../data/depdata";

import {
  FiCalendar,
  FiClock,
  FiBookOpen,
  FiFolder,
  FiArrowRight,
  FiCheckCircle,
  FiStar,
} from "react-icons/fi";

import { FaGraduationCap } from "react-icons/fa";

const Depcart = ({ activeTab = "All Batches" }) => {
  // Filter Courses
  const filteredData = depdata.filter((item) => {
    if (activeTab === "All Batches") {
      return true;
    }

    if (activeTab === "Offline / Campus") {
      return item.mode === "Offline / Campus" ||
        item.mode === "Online/Offline";
    }

    if (activeTab === "Live Online") {
      return item.mode === "Live Online" ||
        item.mode === "Online/Offline";
    }

    return true;
  });

  return (
    <section className="py-8" id="schedules">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

        {filteredData.length > 0 ? (
          filteredData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.12,
              }}
              className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Course Image */}
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-[190px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <span className="absolute left-3 top-3 rounded-md bg-[#111827] px-2 py-1 text-[9px] font-bold text-white">
                  {item.code}
                </span>

                <span className="absolute right-3 top-3 rounded-md bg-blue-600 px-2 py-1 text-[10px] font-semibold text-white">
                  {item.mode}
                </span>

                <span className="absolute bottom-3 left-3 rounded-md bg-orange-500 px-2 py-1 text-xs font-bold text-white">
                  {item.category}
                </span>

                <span className="absolute bottom-3 right-3 rounded-md bg-red-600 px-2 py-1 text-[10px] font-bold text-white">
                  {item.discount}
                </span>
              </div>

              {/* Card Content */}
              <div className="p-4">

                {/* Rating */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1 rounded-md border border-gray-200 px-2 py-1 text-[10px]">
                    <FiStar className="fill-yellow-400 text-yellow-400" />

                    <span className="font-bold text-gray-800">
                      {item.rating}
                    </span>

                    <span className="text-gray-500">
                      ({item.reviews})
                    </span>
                  </div>

                  <span className="flex items-center gap-1 text-[10px] text-gray-500">
                    <FiCheckCircle className="text-green-500" />
                    {item.certificate}
                  </span>
                </div>

                {/* Title */}
                <h3 className="mt-3 min-h-[48px] text-base font-bold leading-6 text-gray-900 transition-colors group-hover:text-sky-600">
                  {item.title}
                </h3>

                {/* Schedule */}
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="flex items-center gap-1 text-[10px] font-semibold text-gray-400">
                    <FiCalendar className="text-sky-500" />
                    SCHEDULE:
                  </span>

                  {item.schedule.map((day) => (
                    <span
                      key={day}
                      className="rounded-md border border-sky-100 bg-sky-50 px-2 py-1 text-[9px] font-semibold text-sky-600"
                    >
                      {day}
                    </span>
                  ))}

                  <span className="flex items-center gap-1 rounded-md bg-gray-100 px-2 py-1 text-[9px] font-semibold text-gray-600">
                    <FiClock className="text-sky-500" />
                    {item.time}
                  </span>
                </div>

                {/* Course Information */}
                <div className="mt-4 grid grid-cols-3 divide-x divide-gray-200 rounded-xl border border-gray-100 bg-gray-50 py-3">
                  <div className="flex flex-col items-center gap-1">
                    <FiBookOpen className="text-sm text-sky-500" />
                    <span className="text-[10px] font-semibold text-gray-700">
                      {item.classes}
                    </span>
                  </div>

                  <div className="flex flex-col items-center gap-1">
                    <FiClock className="text-sm text-sky-500" />
                    <span className="text-[10px] font-semibold text-gray-700">
                      {item.duration}
                    </span>
                  </div>

                  <div className="flex flex-col items-center gap-1">
                    <FiFolder className="text-sm text-sky-500" />
                    <span className="text-[10px] font-semibold text-gray-700">
                      {item.projects}
                    </span>
                  </div>
                </div>

                {/* Course Fee */}
                <div className="mt-4">
                  <p className="text-[9px] font-semibold uppercase tracking-wide text-gray-400">
                    Course Fee
                  </p>

                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <span className="text-2xl font-extrabold text-gray-900">
                      ৳{Number(item.fee).toLocaleString("en-US")}
                    </span>

                    <span className="text-xs text-gray-400 line-through">
                      ৳{Number(item.oldFee).toLocaleString("en-US")}
                    </span>

                    <span className="rounded-md bg-red-50 px-2 py-1 text-[9px] font-bold text-red-500">
                      {item.discount}
                    </span>
                  </div>
                </div>

                {/* Start Date */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] text-gray-500">
                    <FiCalendar className="mr-1 inline text-sky-500" />
                    Starts: {item.startDate}
                  </span>

                  <span className="text-[10px] font-semibold text-green-600">
                    Admissions Open
                  </span>
                </div>

                {/* Buttons */}
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <a
                    href="#contact"
                    className="flex items-center justify-center gap-2 rounded-lg bg-sky-500 px-3 py-3 text-xs font-bold text-white transition-all duration-300 hover:bg-sky-600"
                  >
                    <FaGraduationCap className="text-sm" />
                    Enroll Now
                  </a>

                  <a
                    href="#contact"
                    className="group/btn flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-3 py-3 text-xs font-bold text-gray-700 transition-all duration-300 hover:border-sky-500 hover:text-sky-600"
                  >
                    Details

                    <FiArrowRight className="transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full py-12 text-center">
            <p className="text-gray-500">
              No training batches available.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Depcart;
