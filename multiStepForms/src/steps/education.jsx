import React, { useContext, useState,useEffect } from "react";
import { StepperContext } from "../Context/stepperContext";
import Input from "../ResuableComponents/Input";
import Label from "../ResuableComponents/label";

function Education() {
  const { userData, setUserData } = useContext(StepperContext);
 
  const [form, setForm] = useState({
    qualification: userData.qualification || "",
    university: userData.university || "",
    year: userData.year || "",
  });
 

 const handleChange=(e)=>{
  const{name,value}=e.target;
  let newValue=value;


  if(e.target.type==="text")
  {
    newValue=value
    .toUpperCase()
    //  .replace(/\b\w/g, (char) => char.toUpperCase());
  }
  setForm({...form,[name]:newValue});
 }

 //auto saving 
useEffect(()=>{
  setUserData((prevData)=>({...prevData,...form}));
},[form,setForm]);


 
  return (
    <div className="flex flex-col gap-4">
      <Label 
      text="Highest Education Qualification" 
      className="text-xl font-semibold text-center mb-4"/>
      
      <Input
      type="text"
      name="qualification"
      placeholder="Qualification"
      value={form.qualification} 
      onChange={handleChange} 
      className="border rounded-2xl"
      required />

      <Input 
      type="text"
      name="university" 
      placeholder="University" 
      value={form.university} 
      onChange={handleChange} 
      className="border rounded-2xl"
      required />

      <Input 
      name="year" 
      type="number"
      placeholder="Passing Year" 
      value={form.year}
      min="2020"
      max="2026"
      onChange={handleChange}
      className="border rounded-2xl" 
      required />

      
    </div>
  );
}

export default Education;
