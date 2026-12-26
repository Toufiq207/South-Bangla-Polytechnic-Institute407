import { button } from 'framer-motion/client'
import React from 'react'

const Button = ({ className,text }) => {
  return (
    <button className={`border border-blue-600 text-blue-600 px-6 py-3 rounded-md hover:bg-blue-600 hover:text-white duration-300 ${className}`}>{text}</button>
  )
}

export default Button