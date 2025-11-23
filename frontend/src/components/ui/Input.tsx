// src/components/ui/Input.tsx
//componente de input reutilizable
import React from "react";
//recibe label de un input
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}
//renderiza un input con su label asociado
const Input: React.FC<InputProps> = ({ label, ...props }) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <input
        {...props}
        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
      />
    </div>
  );
};

export default Input;
