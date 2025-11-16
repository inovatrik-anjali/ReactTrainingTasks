import React from "react";
function Dropdown({
   label,
   name,
   value ,
   onChange,
   options=[],
   placeholder="Select an option",
   className=""
})

{
    return(
        <div className="flex flex-col gap-1">
            {label &&<label className="font-medium text-gray-700">
              {label}  </label>}


              <select
                name={name}
                value={value}
                onChange={onChange}
                className={`border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-200 ${className}`}>
                  
                  <option value="">{placeholder}</option>
                     {options.map((opt, index) => (
                     <option key={index} value={opt.value}>
                     {opt.label}
                 </option>
                     ))}

              </select>
        </div>


    );
}
export default Dropdown;