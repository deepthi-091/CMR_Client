"use client";

import React from "react";

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "success" | "danger" | "secondary";
  size?: "sm" | "md";
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg text-sm font-medium " +
    "transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-offset-1";

  const sizes = {
    sm: "px-3 py-1.5",
    md: "px-5 py-2.5",
  };

  const variants = {
    primary:
      "bg-blue-600 text-white hover:bg-blue-700 " +
      "focus:ring-blue-500 shadow-sm hover:shadow-md",

    success:
      "bg-emerald-600 text-white hover:bg-emerald-700 " +
      "focus:ring-emerald-500 shadow-sm hover:shadow-md",

    danger:
      "bg-red-50 text-red-600 hover:bg-red-100 " +
      "focus:ring-red-500",

    secondary:
      "bg-gray-100 text-gray-800 hover:bg-gray-200 " +
      "focus:ring-gray-400",
  };

  return (
    <button
      {...props}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}