
import React from "react";

const Button = ({ text, icon, arrow, className = "", variant = "primary" }) => {
  const variants = {
    primary:
      "bg-gradient-to-r from-sky-500 to-cyan-500 text-white shadow-lg shadow-sky-500/30 hover:shadow-sky-500/50",

    secondary:
      "bg-[#111329] text-white shadow-md hover:bg-[#202440]",
  };

  return (
    <button
      type="button"
      className={`
        inline-flex items-center justify-center gap-2
        px-6 py-3 rounded-xl
        text-sm font-semibold
        transition-all duration-300 ease-in-out
        hover:-translate-y-1
        active:scale-95
        ${variants[variant]}
        ${className}
      `}
    >
      {icon}
      <span>{text}</span>
      {arrow}
    </button>
  );
};

export default Button;
