import React from 'react'

const Button = ({ className, text, icon, arrow }) => {
  return (
    <button
      className={`flex items-center justify-center gap-3 px-7 py-4 rounded-xl font-semibold duration-300 hover:scale-105 ${className}`}
    >
      {icon}
      <span>{text}</span>
      {arrow}
    </button>
  )
}

export default Button