
import React from "react";
import { FaChevronRight } from "react-icons/fa";

export const Departmetcard = ({ dep, para, icon }) => {
  return (
    <a
      href="#contact"
      className="
        group flex min-h-[76px] w-full items-center gap-3
        rounded-xl border border-gray-200
        bg-white px-4 py-3
        shadow-sm
        transition-all duration-300
        hover:-translate-y-1
        hover:border-cyan-300
        hover:shadow-lg hover:shadow-cyan-500/10
      "
    >
      {/* Icon */}
      <div
        className="
          flex h-10 w-10 flex-shrink-0 items-center
          justify-center rounded-xl
          bg-cyan-50 text-xl text-cyan-500
          transition-all duration-300
          group-hover:bg-cyan-500
          group-hover:text-white
          group-hover:rotate-3
        "
      >
        {icon}
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-sm font-bold text-slate-800 transition-colors duration-300 group-hover:text-cyan-600">
          {dep}
        </h3>

        <p className="mt-1 truncate text-[11px] text-gray-500">
          {para}
        </p>
      </div>

      {/* Arrow */}
      <FaChevronRight
        className="
          flex-shrink-0 text-xs text-gray-400
          transition-all duration-300
          group-hover:translate-x-1
          group-hover:text-cyan-500
        "
      />
    </a>
  );
};
