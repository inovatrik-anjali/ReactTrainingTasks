import React from "react";

function RadioButtonGroup({ 
    label,
     name,
    options = [],
    selectedValue,
    onChange,
    className="",
 }) {
  return (
    <div className="flex flex-col">
      {label && <h3 className="text-gray-700 font-semibold mb-2">{label}</h3>}
      <div className={` gap-4 flex ${className}`}>
      {options.map((option, index) => (
        <label key={index} className="flex gap-2 items-center cursor-pointer">
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={selectedValue === option.value}
            onChange={() => onChange(option.value)}
            className="accent-blue-500 w-4 h-4"
          />
          
          <span className="text-gray-600">{option.label}</span>
        </label>
      ))}
    </div>
    </div>
  );
}

export default RadioButtonGroup;
