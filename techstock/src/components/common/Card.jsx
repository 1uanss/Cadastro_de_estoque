import React from 'react'

export const Card = ({ children, className = '' }) => {
  return <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-md p-4 transition-all hover:shadow-lg ${className}`}>{children}</div>
}