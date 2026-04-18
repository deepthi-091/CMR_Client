"use client";

import * as React from "react";

interface InputFieldProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  value?: string;
}

export default function InputField({
  value,
  onChange,
  className = "",
  ...props
}: InputFieldProps) {
  const isControlled = value !== undefined && onChange !== undefined;

  return (
    <input
      {...props}
      {...(isControlled
        ? { value, onChange }
        : { defaultValue: value })}
       className="w-full pl-11 pr-4 py-2.5 rounded-lg border border-gray-200 
               text-base text-gray-900 placeholder-gray-500
               focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500
               transition-colors duration-150"
    />
  );
}
