"use client";

import React from "react";

interface SelectFieldProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options: string[];
  value?: string;
}

export default function SelectField({
  options,
  value,
  onChange,
  ...props
}: SelectFieldProps) {
  const isControlled = value !== undefined && onChange !== undefined;

  return (
    <select
      {...props}
      {...(isControlled
        ? { value, onChange }
        : { defaultValue: value })}
      className="
        w-full
        rounded-lg
        border
        border-gray-200
        bg-white
        px-4
        py-2.5
        text-sm
        text-gray-900
        transition-colors
        duration-150
        focus:outline-none
        focus:border-blue-500
        focus:ring-1
        focus:ring-blue-500
        hover:border-gray-300
      "
    >
      <option value="">Select</option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}