
import React from 'react';
import { FiLayout, FiChevronRight } from 'react-icons/fi';

export const Departmetcard = () => {
  return (
    <div className="w-full max-w-[280px]">

      <div className="group flex items-center justify-between
        gap-3 px-4 py-3 bg-white
        border border-gray-200 rounded-2xl
        shadow-sm hover:shadow-md
        hover:border-cyan-300 transition-all duration-300
        cursor-pointer">

        {/* Left Icon & Text */}
        <div className="flex items-center gap-3">

          {/* Icon Box */}
          <div className="w-10 h-10 rounded-xl
            bg-cyan-50 border border-cyan-100
            flex items-center justify-center
            group-hover:bg-cyan-500 transition-all">

            <FiLayout className="text-cyan-600 text-xl
              group-hover:text-white transition-all" />

          </div>

          {/* Content */}
          <div>
            <h3 className="text-sm font-bold text-gray-800">
              Industrial attachment
            </h3>

            <p className="text-xs text-gray-500 mt-0.5">
              UI/UX & Creative
            </p>
          </div>

        </div>

        {/* Arrow */}
        <FiChevronRight className="text-gray-400 text-lg
          group-hover:text-cyan-500
          group-hover:translate-x-1 transition-all" />

      </div>

    </div>
  );
};
