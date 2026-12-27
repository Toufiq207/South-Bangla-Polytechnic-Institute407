import React from "react";
import { FiChevronRight } from "react-icons/fi";

export const Departmetcard = ({ dep, para, icon }) => {
  return (
    <div className="w-[280px] shrink-0">
      <div className="group flex items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white px-4 py-3 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:bg-cyan-50 hover:shadow-xl hover:shadow-cyan-200/50 cursor-pointer">

        <div className="flex items-center gap-3">
          {/* Icon */}
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-100 bg-cyan-50 transition-all duration-300 group-hover:bg-cyan-500">
            {icon &&
              React.cloneElement(icon, {
                className:
                  "text-xl text-cyan-600 transition-all duration-300 group-hover:text-white",
              })}
          </div>

          {/* Text */}
          <div>
            <h3 className="text-sm font-bold text-gray-800 transition-all duration-300 group-hover:text-cyan-600">
              {dep}
            </h3>

            <p className="mt-0.5 text-xs text-gray-500 transition-all duration-300 group-hover:text-gray-700">
              {para}
            </p>
          </div>
        </div>

        <FiChevronRight className="shrink-0 text-lg text-gray-400 transition-all duration-300 group-hover:translate-x-1 group-hover:text-cyan-500" />
      </div>
    </div>
  );
};