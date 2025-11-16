import React from "react";
import { Link as RouterLink } from "react-router-dom";

function LinkComponent({
  to = "#",
  text,
  Icon,
  className = "",
  IconPosition = "left",
  target = "_self",
  active=false,
  underline = false
}) {
  return (
    <RouterLink
      to={to}
      target={target}
      className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors duration-200
        ${underline ? "underline" : ""}
        ${active ? "bg-white text-pink-600 font-semibold" : "text-white hover:text-blue-400"}
        ${className}`}
    >
      {Icon && IconPosition === "left" && <span>{Icon}</span>}
      <span>{text}</span>
      {Icon && IconPosition === "right" && <span>{Icon}</span>}
    </RouterLink>
  );
}

export default LinkComponent;
