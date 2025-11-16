import React, { useContext, useState,useEffect } from "react";
import { StepperContext } from "../Context/stepperContext";
import CheckboxGroup from "../ResuableComponents/checkbox";
import Label from "../ResuableComponents/label";

function Hobbies()
{
    const{userData,setUserData}=useContext(StepperContext);

    const [form,setForm]=useState({
        Hobbies: userData.Hobbies||[]

       
    })


    const handleChange = (e) => {
         
        const { name, value } = e.target;
         
        
        if (Array.isArray(value)) {
         setForm({ ...form, [name]: value });
         } else {
         setForm({ ...form, [name]: value });
    }
    };

    useEffect(()=>
      {
        setUserData((prevData)=>({...prevData,...form}));
      },[form,setUserData]);
        

    return(
        <div className="flex flex-col gap-4">
      <Label 
        text="Hobbies" 
        className="text-xl font-semibold text-center mb-4"
      />

        <CheckboxGroup
              name="Hobbies"
              value={form.Hobbies}
              onChange={handleChange}
              className="flex-col"
            options={[
        { value: "Reading", label: "Reading" },
          { value: "Traveling", label: "Traveling" },
          { value: "Gaming", label: "Gaming" },
          { value: "Cooking", label: "Cooking" },
          { value: "Sports", label: "Sports" },
          { value: "Music", label: "Music" },
       ]}
      />
   </div>
    )

}
export default Hobbies;