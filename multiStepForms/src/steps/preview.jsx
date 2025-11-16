import React, { useContext } from "react";
import { StepperContext } from "../Context/stepperContext";


function Preview() {
  const { userData } = useContext(StepperContext);

  return (
    <div>
      <h2 className="text-xl font-semibold text-center mb-4">Preview All Details</h2>
      <div className="border p-5 rounded-lg bg-gray-50">
        {Object.entries(userData).length > 0 ? (
          Object.entries(userData).map(([key, value]) => (
            <p key={key} className="mb-2">
              <strong className="capitalize">{key.replace(/([A-Z])/g, " $1")}:</strong> {value}
            </p>
          ))
        ) : (
          <p>No data saved yet.</p>
        )}
      </div>

     
    </div>
  );
}

export default Preview;
