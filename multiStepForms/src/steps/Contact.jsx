import React, { useContext, useEffect, useState } from "react";
import { StepperContext } from "../Context/stepperContext";
import Input from "../ResuableComponents/Input";
import Label from "../ResuableComponents/label";

import { FaEnvelope, FaPhone, FaUser, FaMapMarkerAlt } from "react-icons/fa";

function Contact() {
  const { userData, setUserData } = useContext(StepperContext);

  const [form, setForm] = useState({
    phone: userData.phone || "", 
    email: userData.email || "",
    address: userData.address || "",
    emergencyName: userData.emergencyName || "",
    emergencyNumber: userData.emergencyNumber || "",
  });

 
  const handleChange = (e) => {
    const { name, value, type } = e.target;
    let newValue = value;

    if (type === "text") {
    
      newValue = value
        .toLowerCase()
        .replace(/\b\w/g, (char) => char.toUpperCase());
    } 
    else if (type === "email") {
      newValue = value.toLowerCase();
    }

    if (name === "phone" || name === "emergencyNumber") {
    newValue = value.replace(/[^0-9]/g, ""); 
  }


    setForm({ ...form, [name]: newValue });
  };

  
  useEffect(()=>
  {
    setUserData((prevData)=>({...prevData,...form}));
  },[form,setUserData]);
    

  return (
    <div className="flex flex-col gap-4">
      <Label 
        text="Work Experience" 
        className="text-xl font-semibold text-center mb-4"
      />

    
      <Input
        type="tel"
        name="phone"
        placeholder="10-digit phone number"
        value={form.phone}
        onChange={handleChange}
        pattern="^[6-9]\d{9}$"
        required
        rightIcon={<FaPhone />}
        className="rounded-2xl border"
      />

     
      <Input
        type="email"
        name="email"
        placeholder="Enter Email Address"
        value={form.email}
        onChange={handleChange}
        pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
        required
        rightIcon={<FaEnvelope />}
        className="rounded-2xl border"
      />

     
      <Input
        type="text"
        name="address"
        placeholder="Enter Address"
        value={form.address}
        onChange={handleChange}
        required
        rightIcon={<FaMapMarkerAlt />}
        className="rounded-2xl border"
      />

     
      <Input
        type="text"
        name="emergencyName"
        placeholder="Emergency Contact Name"
        value={form.emergencyName}
        onChange={handleChange}
        required
        rightIcon={<FaUser className="text-red-500" />}
        className="rounded-2xl border"
      />

      
      <Input
        type="tel"
        name="emergencyNumber"
        placeholder="Emergency Contact Number"
        value={form.emergencyNumber}
        onChange={handleChange}
        pattern="^[6-9]\d{9}$"
        required
        rightIcon={<FaPhone className="text-red-500" />}
        className="rounded-2xl border"
      />

      
    </div>
  );
}

export default Contact;
