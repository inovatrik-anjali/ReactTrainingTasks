import React from "react";
import "../Styles/Button.css";


function Button({
  type = "button",
  text,
  onClick,
  variant = "",
  Icon,
  IconPosition = "left",
  IconSize = 5,
  disabled = false,
  className = "",
}) {
  const iconOnly = Icon && !text;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        inline-flex items-center justify-center
        font-semibold rounded-xl
        transition duration-200 ease-in-out
        ${variant}
        ${iconOnly ? "w-10 h-10" : "py-2 px-4"}
        ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
        ${className}
      `}
    >
      {/* Left Icon */}
      {Icon && IconPosition === "left" && !iconOnly && (
        <span
          className={`mr-2 inline-flex items-center justify-center w-${IconSize} h-${IconSize}`}
        >
          {Icon}
        </span>
      )}

      {/* Button Text */}
      {text}

      {/* Right Icon */}
      {Icon && IconPosition === "right" && !iconOnly && (
        <span
          className={`ml-2 inline-flex items-center justify-center w-${IconSize} h-${IconSize}`}
        >
          {Icon}
        </span>
      )}

      {/* Icon-only button */}
      {iconOnly && (
        <span
          className={`inline-flex items-center justify-center w-${IconSize} h-${IconSize}`}
        >
          {Icon}
        </span>
      )}
    </button>
  );
}

export default Button;
