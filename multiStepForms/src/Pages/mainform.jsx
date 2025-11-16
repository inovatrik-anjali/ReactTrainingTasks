import React, { useState } from "react";
import Stepper from "../Components/stepper";
import { StepperContext } from "../Context/stepperContext";
import StepperControl from "../Components/stepperControl";
import Personal from "../steps/personal";
import Education from "../steps/education";
import Preview from "../steps/preview";
import Family from "../steps/family";
import Label from "../ResuableComponents/label";
import Contact from "../steps/Contact";
import Work from "../steps/work";
import Hobbies from "../steps/hobbies";






function MainForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [userData, setUserData] = useState({});
  const [isSubmitted,setIsSubmitted]=useState(false);

  const steps = [
    "Personal",
     "Education", 
     "Family", 
     "Contact", 
     "Work", 
     "Hobby",
    "Preview"
    ];

  const displayStep = (step) => {
    switch (step) {
    case 1: return <Personal />;
    case 2: return <Education />;
    case 3: return <Family />;
    case 4: return <Contact />;
    case 5: return <Work />;
    case 6: return <Hobbies/>;
    case 7: return <Preview />;
    default: return null;
    }
  };

   const handleClick = (direction) => {
    if (direction === "next") {
      if (currentStep === steps.length) {
        // Last step clicked, show success
        setIsSubmitted(true);
      } else {
        setCurrentStep((prev) => prev + 1);
      }
    } else {
      setCurrentStep((prev) => Math.max(prev - 1, 1));
    }
  };

  return (
   
    <div className="md:w-1/2 mx-auto shadow-xl rounded-2xl pb-2 bg-white">
     
     <div className="flex items-center justify-center mt-4 mb-8">
        <Label text="Registration Form" className="text-blue-500 font-semibold text-2xl underline"/>
     </div>

      <div className="container horizontal mt-5">
        <Stepper steps={steps} currentStep={currentStep} />
      </div>

      <div className="my-10 p-10">
        {/* <StepperContext.Provider value={{ userData, setUserData }}>
          {displayStep(currentStep)}
        </StepperContext.Provider> */}

        <StepperContext.Provider value={{ userData, setUserData }}>
         {isSubmitted ? (
        <div className="text-center text-green-600 font-bold text-xl">
      <p> Congratulations!</p>
      <p>Your registration is completed successfully.</p>
       </div>
       ) : (
       displayStep(currentStep)
  )}
</StepperContext.Provider>
      </div>

      {/* <StepperControl handleClick={handleClick} currentStep={currentStep} steps={steps} /> */}
      <StepperControl
       handleClick={handleClick}
        currentStep={currentStep}
        steps={steps}
         isSubmitted={isSubmitted}
/>
    </div>
  );
}

export default MainForm;
