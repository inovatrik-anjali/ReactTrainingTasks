import React, { useState } from "react";
import Label from "../ResuableComponents/label";
import LinkComponent from "../ResuableComponents/Link";
import { FaTachometerAlt, FaUser, FaBars, FaTimes } from "react-icons/fa";

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      {/* Burger Menu Button - only on mobile */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 text-white bg-gray-800 p-2 rounded-md focus:outline-none"
      >
        {isOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-screen bg-pink-400 w-64 transform transition-transform duration-300 ease-in-out z-40
        ${isOpen ? "translate-x-0" : "-translate-x-full"} 
        md:translate-x-0 md:static md:w-48`}
      >
        <div className="flex flex-col p-5 space-y-6">
          <Label
            text="DashBoard"
            className="text-white font-semibold text-xl border-b border-gray-700 ml-10"
          />

          <LinkComponent
            text="Dashboard"
            to="/dashboard"
            className="text-white hover:text-blue-400 flex items-center gap-2"
            Icon={<FaTachometerAlt />}
          />

          <LinkComponent
            text="User"
            to="/Users"
            className="text-white hover:text-blue-400 flex items-center gap-2"
            Icon={<FaUser/> }
           
          />
        </div>
      </div>

      {/* Overlay for mobile (click to close) */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </div>
  );
}

export default Sidebar;
