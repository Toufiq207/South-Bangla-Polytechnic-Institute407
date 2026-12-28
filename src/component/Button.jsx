
import React from "react";

const Button = ({
  text,
  children,
  icon,
  arrow,
  className = "",
  variant = "primary",
}) => {
  const variants = {
    primary:
      "bg-gradient-to-r from-sky-500 to-cyan-500 text-white shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40",

    secondary:
      "bg-[#11182f] text-white shadow-md hover:bg-slate-800",
  };

  return (
    <button
      type="button"
      className={`
        group inline-flex items-center justify-center gap-2
        rounded-xl px-6 py-3
        text-sm font-semibold
        transition-all duration-300 ease-in-out
        hover:-translate-y-1
        active:scale-95
        ${variants[variant]}
        ${className}
      `}
    >
      {icon && (
        <span className="transition-transform duration-300 group-hover:scale-110">
          {icon}
        </span>
      )}

      <span>{text || children}</span>

      {arrow && (
        <span className="transition-transform duration-300 group-hover:translate-x-1">
          {arrow}
        </span>
      )}
    </button>
  );
};

export default Button;
