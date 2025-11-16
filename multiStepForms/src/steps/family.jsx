import React, { useContext, useEffect, useState } from "react";
import { StepperContext } from "../Context/stepperContext";
import Label from "../ResuableComponents/label";
import Input from "../ResuableComponents/Input";

import RadioButtonGroup from "../ResuableComponents/Radio";

function Family() {
  const { userData, setUserData } = useContext(StepperContext);

  const [form, setForm] = useState({
    fathername: userData.fathername || "",
    mothername: userData.mothername || "",
    numberofSiblings: userData.numberofSiblings || "",
    maritalstatus: userData.maritalstatus || "",
  });

  
  const handleChange = (e) => {
    const { name, value, type } = e.target;
    let newValue = value;

    if (type === "text") {
      newValue = value
        .toLowerCase()
        .replace(/\b\w/g, (char) => char.toUpperCase());
    }

    setForm({ ...form, [name]: newValue });
  };

  

  const maritalOptions = [
    { label: "Single", value: "Single" },
    { label: "Married", value: "Married" },
    { label: "Divorce", value: "Divorce" },
  ];


  useEffect(()=>{
    setUserData((prevData)=>({...prevData,...form}));

  },[form,setUserData]);

  return (
    <div className="flex flex-col gap-4">
      <Label
        text="Family Information"
        className="text-xl font-semibold text-center mb-4"
      />

      <Input
        type="text"
        placeholder="Father Name"
        name="fathername"
        value={form.fathername}
        onChange={handleChange}
        required
        className="border rounded-2xl"
      />

      <Input
        type="text"
        placeholder="Mother Name"
        name="mothername"
        value={form.mothername}
        onChange={handleChange}
        required
        className="border rounded-2xl"
      />

      <Input
        type="number"
        name="numberofSiblings"
        min="0"
        max="5"
        placeholder="Number of Siblings"
        value={form.numberofSiblings}
        onChange={handleChange}
        className="border rounded-2xl"
      />

      <RadioButtonGroup
        label="Marital Status"
        name="maritalstatus"
        options={maritalOptions}
        selectedValue={form.maritalstatus}
        onChange={(value) => setForm((prev) => ({...prev,maritalstatus:value}))}
        className="flex-col"
      />

      
    </div>
  );
}

export default Family;
