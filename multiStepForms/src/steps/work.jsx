import React, { useContext, useEffect, useState } from "react";
import { StepperContext } from "../Context/stepperContext";
import Label from "../ResuableComponents/label";
import Dropdown from "../ResuableComponents/dropdown";
import Input from "../ResuableComponents/Input";
import CheckboxGroup from "../ResuableComponents/checkbox";


function Work()
{
    const{userData,setUserData}=useContext(StepperContext);

    const[form,setForm]=useState({

         JobTitle: userData.JobTitle || "", 
         Department: userData.Department||"",
         Experience: userData.Experience||"",
         Skills: userData.Skills||[],
    })

    const handleChange = (e) => {
    const { name, value } = e.target;

    // If Skills field is being updated (array from CheckboxGroup)
    if (Array.isArray(value)) {
        setForm({ ...form, [name]: value });
    } else {
        setForm({ ...form, [name]: value });
    }
};

    useEffect(()=>{
        setUserData((prevData)=>({...prevData,...form}))
    },[form,setUserData]);


    return(
        <div className="flex flex-col gap-4">

             <Label 
             text="Work Details" 
             className="text-xl font-semibold text-center mb-4"/>

             <Dropdown
             label="select job title"
             name="JobTitle"
             value={form.JobTitle}
             onChange={handleChange}
             placeholder="select job role"
             options={[
                {value:"Manager" ,label:"Manger"},
                {value:"Asist.Manager" ,label:"Assistant Manager"},
                {value:"HR" ,label:"HR"},
                {value:"Developer" ,label:"Developer"},

             ]}/>

             <Dropdown
             label="select department"
             name="Department"
             value={form.Department}
             onChange={handleChange}
             placeholder="select Department"
             options={[
                {value:"FrontEnd developer" ,label:" Front End"},
                {value:"BackEnd developer" ,label:"Back End"},
                {value:"API integration" ,label:"API integration"},
                {value:"Finance" ,label:"Finance"},

             ]}/>

             <Label text="Select years of expirence"/>

             <Input 
             type="number"
             name="Experience"
             placeholder="Years of Experience"
             value={form.Experience}
             onChange={handleChange}
             min="1"
             max="5"/>
             <Label text="check your skills"/>

             <CheckboxGroup
              name="Skills"
              value={form.Skills}
              onChange={handleChange}
            options={[
        { value: "HTML", label: "HTML" },
        { value: "CSS", label: "CSS" },
        { value: "JavaScript", label: "JavaScript" },
        { value: "SQL", label: "SQL" },
        { value: "ASP.NET", label: "ASP.NET" },
        { value: "React", label: "React" },
    ]}
    className="flex-row"
/>


             


        </div>
        

    );

}
export default Work;