import React, { useContext, useState, useEffect } from "react";
import { StepperContext } from "../Context/stepperContext";
import Input from "../ResuableComponents/Input";
import RadioButtonGroup from "../ResuableComponents/Radio";
import Label from "../ResuableComponents/label";
import { FaEnvelope } from "react-icons/fa";

function Personal() {
  const { userData, setUserData } = useContext(StepperContext);

  const [form, setForm] = useState({
    firstName: userData.firstName || "",
    lastName: userData.lastName || "",
    dob: userData.dob || "",
    gender: userData.gender || "",
    address: userData.address || "",
    email:userData.email ||"",
  });

  const genderOptions = [
    { label: "Male", value: "Male" },
    { label: "Female", value: "Female" },
    { label: "Others", value: "Others" },
  ];

  const today = new Date();
  const maxDate = new Date(today.getFullYear() - 20, today.getMonth(), today.getDate());
  const minDate = new Date(today.getFullYear() - 55, today.getMonth(), today.getDate());

  // Update form state and auto-save to userData
  const handleChange = (e) => {
    const { name, value, type } = e.target;
    let newValue = value;

    // Capitalize text fields
    if (type === "text") {
      newValue = value.toLowerCase().replace(/\b\w/g, (char) => char.toUpperCase());
    }
    if(type==="email"){
      newValue=value.toLowerCase();
    }

    // DOB validation
    if (name === "dob") {
      const selectedDate = new Date(value);
      if (selectedDate > maxDate || selectedDate < minDate) {
        alert("Age must be between 20 and 55 years");
        return;
      }
    }

    // Update local form state
    setForm((prevForm) => ({ ...prevForm, [name]: newValue }));
  };

  // Auto-save 
  useEffect(() => {
    setUserData((prevData) => ({ ...prevData, ...form }));
  }, [form, setUserData]);

  return (
    <div className="flex flex-col gap-4">
      <Label
        text="Personal Details"
        className="text-xl font-semibold text-center mb-4"
      />

      <Input
        name="firstName"
        placeholder="First Name"
        value={form.firstName}
        onChange={handleChange}
        required
        className="border rounded-2xl"
      />

      <Input
        name="lastName"
        placeholder="Last Name"
        value={form.lastName}
        onChange={handleChange}
        required
        className="border rounded-2xl"
      />

      <Input
        name="dob"
        type="date"
        placeholder="Enter DOB"
        value={form.dob}
        onChange={handleChange}
        min={minDate.toISOString().split("T")[0]}
        max={maxDate.toISOString().split("T")[0]}
        required
        className="border rounded-2xl"
      />

      <Input
        name="address"
        type="text"
        placeholder="Enter your Address"
        value={form.address}
        onChange={handleChange}
        required
        className="border rounded-2xl"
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

      <RadioButtonGroup
        label="Gender"
        name="gender"
        options={genderOptions}
        selectedValue={form.gender}
        onChange={(value) => setForm((prev) => ({ ...prev, gender: value }))}
        className="flex-row gap-8 border rounded-2xl"
      />
    </div>
  );
}

export default Personal;
