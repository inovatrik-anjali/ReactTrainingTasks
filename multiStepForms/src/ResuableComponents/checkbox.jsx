import React from "react";

function CheckboxGroup({ 
  label,
  name,
  value = [], // array from form
  options = [],
  onChange,
  className = ""   // ✅ added this
}) 
{
  const handleClick = (checkedValue) => {
    let updatedValues;

    if (value.includes(checkedValue)) {
      updatedValues = value.filter((v) => v !== checkedValue);
    } else {
      updatedValues = [...value, checkedValue];
    }

    onChange({
      target: {
        name: name,
        value: updatedValues
      }
    });
  };

  return (
    <div className={`flex gap-2 ${className}`}>   
      
      {label && <p className="font-normal">{label}</p>}

      {options.map((opt) => (
        <label key={opt.value} className="flex items-center gap-4">
          <input
            type="checkbox"
            name={name}
            value={opt.value}
            checked={value.includes(opt.value)}
            onChange={() => handleClick(opt.value)}
          />
          {opt.label}
        </label>
      ))}
    </div>
  );
}

export default CheckboxGroup;
