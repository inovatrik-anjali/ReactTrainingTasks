import React from "react";
import Button from "../ResuableComponents/Button";

function StepperControl({ handleClick, currentStep, steps, isSubmitted }) {
  return (
    <div className="container flex justify-around mt-4 mb-8">

      {/* Back Button */}
      <Button
        onClick={() => handleClick("back")}
        text="Back"
        variant="bg-green-600 text-black hover:bg-gray-400"
        className={`${currentStep === 1 ? "cursor-not-allowed opacity-50" : ""}`}
        disabled={currentStep === 1}
      />

      {/* Next / Confirm Button */}
      <Button
        onClick={() => handleClick("next")}
        text={currentStep === steps.length ? "Confirm" : "Next"}
        variant="bg-green-600 text-white hover:bg-green-700"
        disabled={isSubmitted}         // 🔥 DISABLE AFTER SUBMIT
        className={`${isSubmitted ? "cursor-not-allowed opacity-50" : ""}`}
      />
    </div>
  );
}

export default StepperControl;
