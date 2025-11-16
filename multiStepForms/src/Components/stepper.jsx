import React, { useState, useEffect, useRef } from "react";

function Stepper({ steps = [], currentStep = 1 }) {
  const [newStep, setNewStep] = useState([]);
  const stepRef = useRef();

  const updateStep = (stepNumber, steps) => {
    const newSteps = [...steps];
    for (let i = 0; i < newSteps.length; i++) {
      if (i === stepNumber) {
        newSteps[i] = { 
          ...newSteps[i],
            highlighted: true, 
            selected: true,
            completed: false
           };
      }
       else if (i < stepNumber) {
        newSteps[i] = { 
          ...newSteps[i],
            highlighted: false, 
            selected: true,
            completed: true };
      } 
      else {
        newSteps[i] = { 
          ...newSteps[i],
              highlighted: false,
              selected: false,
              completed: false };
      }
    }
    return newSteps;
  };

  useEffect(() => {
    const stepState = steps.map((step, index) => ({
      description: step,
      completed: false,
      highlighted: index === 0,
      selected: index === 0,
    }));

    stepRef.current = stepState;
    const current = updateStep(currentStep - 1, stepRef.current);
    setNewStep(current);
  }, [steps, currentStep]);

  return (
    <div className="mx-4 p-4 flex justify-between items-center">
      {newStep.map((step, index) => (
        <div key={index} className={`flex items-center ${index !== newStep.length - 1 ? "w-full" : ""}`}>
          <div className="relative flex flex-col items-center text-green-600">
            <div
              className={`rounded-full transition duration-500 ease-in-out border-2 
                h-12 w-12 flex items-center justify-center 
                ${step.selected ? "bg-green-600 text-white border-green-600" : "border-gray-300"}`}
            >
              {step.completed ? 
              <span>&#10003;</span> : index + 1}
            </div>
            <div
              className={`absolute top-0 mt-16 w-32 text-xs font-medium uppercase text-center ${
                step.highlighted ? "text-gray-900" : "text-gray-400"
              }`}
            >
              {step.description}
            </div>
          </div>
          {index !== newStep.length - 1 && (
            <div
              className={`flex-auto border-t-2 transition duration-500 ease-in-out 
                ${step.completed ? "border-green-600" : "border-gray-300" }`}></div>
          )}
        </div>
      ))}
    </div>
  );
}

export default Stepper;
