
import React from 'react';
import { FiChevronRight } from 'react-icons/fi';

export const Departmetcard = ({ dep, para, icon }) => {
  return (
    <div className="w-full max-w-[280px]">

      <div className="group flex items-center justify-between gap-3 px-4 py-3 bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-xl hover:shadow-cyan-200/50 hover:border-cyan-300 hover:bg-cyan-50 transition-all duration-300 cursor-pointer hover:-translate-y-1">

        {/* Left Icon & Text */}
        <div className="flex items-center gap-3">

          {/* Icon Box */}
          <div className="w-10 h-10 min-w-10 rounded-xl bg-cyan-50 border border-cyan-100 flex items-center justify-center group-hover:bg-cyan-500 group-hover:border-cyan-500 transition-all duration-300">

            {icon && React.cloneElement(icon, {
              className: "text-cyan-600 text-xl group-hover:text-white transition-all duration-300"
            })}

          </div>

          {/* Content */}
          <div>
            <h3 className="text-sm font-bold text-gray-800 group-hover:text-cyan-600 transition-colors duration-300">
              {dep}
            </h3>

            <p className="text-xs text-gray-500 mt-0.5 group-hover:text-gray-700 transition-colors duration-300">
              {para}
            </p>
          </div>

        </div>

        {/* Arrow */}
        <FiChevronRight className="text-gray-400 text-lg group-hover:text-cyan-500 group-hover:translate-x-1 transition-all duration-300" />

      </div>
    </div>
  );
};
