import React, { useState } from "react";

function Input({
  name,
  type = "text",
  placeholder = "",
  value = "",
  onChange = () => {},
  leftIcon,
  rightIcon,
  onRightIconClick,
  className = "",
  required = false,
  pattern,
  errorMessage = "Invalid input",
  validateOnBlur = true,
  ...rest
}) {
  const [error, setError] = useState("");

  // Validation logic
  const handleValidation = (val) => {
    if (required && !val.trim()) {
      setError("This field is required");
      return false;
    }
    if (pattern && !new RegExp(pattern).test(val)) {
      setError(errorMessage);
      return false;
    }
    setError("");
    return true;
  };

  // On blur validation
  const handleBlur = () => {
    if (validateOnBlur) {
      handleValidation(value);
    }
  };

  // On input change
  const handleChange = (e) => {
    const val = e.target.value;
    onChange(e); // update parent state

    if (!validateOnBlur) {
      handleValidation(val);
    } else {
      setError("");
    }
  };

  return (
    <div className={`flex flex-col ${className}`}>
      <div className="flex items-center rounded-md px-3 py-2 bg-white  focus-within:ring-2 focus-within:ring-blue-400">
        {/* Left Icon */}
        {leftIcon && <span className="text-gray-500 mr-2">{leftIcon}</span>}

        {/* Actual Input */}
        <input
          type={type}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
          onBlur={handleBlur}
          className="flex-1 outline-none bg-transparent"
          autoComplete="off"
          {...rest}
        />

        {/* Right Icon (like eye toggle) */}
        {rightIcon && (
          <button
            type="button"
            onClick={onRightIconClick}
            className="ml-2 text-gray-500 hover:text-gray-700 focus:outline-none"
          >
            {rightIcon}
          </button>
        )}
      </div>

      {/* Error message */}
      {error && <span className="text-red-500 text-sm mt-1">{error}</span>}
    </div>
  );
}

export default Input;
