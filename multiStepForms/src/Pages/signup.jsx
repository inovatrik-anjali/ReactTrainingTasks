import React from "react";
import { useState } from "react";
import Input from "../ResuableComponents/Input";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import Label from "../ResuableComponents/label";
import Button from "../ResuableComponents/Button";
import LinkComponent from "../ResuableComponents/Link";
function SignUp()
{
    const[showPassword,setShowPassword]= useState(false);
    return(
        <div className="flex flex-col min-h-screen w-full items-center justify-center bg-blue-300">

           <div className=" flex flex-col border px-8 py-4 sm:p-6 md:p-5 rounded-2xl items-center justify-center shadow-lg">
            <Label className="text-xl font-bold mb-4 underline underline-offset-4" text="Create an account"/>
            
        <Input type="text" 
               placeholder="Enter Your UserName"
               className="w-72 sm:w-80 h-12 bg-white rounded-2xl mb-5" />

        <Input type="email" 
               placeholder="Enter Your Email"
               className="w-72 sm:w-80 h-12 bg-white rounded-2xl mb-5"/>

        <Input type="phone" 
               placeholder="Enter your Phone number"
               className="w-72 sm:w-80 h-12 bg-white rounded-2xl mb-5"/>
       
        <Input type={showPassword? 'text' : 'password'}
            placeholder="Enter Your Password"
            rightIcon={showPassword?<FaEye/>:<FaEyeSlash/>}
            onRightIconClick={()=>setShowPassword(!showPassword)}
             className="w-72 sm:w-80 h-12 bg-white rounded-2xl mb-5"
            />

            <Button type="submit"
            text="SignUp"
            onClick={()=>alert("you clicked sign up ")}
            variant="btn btn-primary btn-outline"
            className="w-72 sm:w-80 h-12 bg-white rounded-2xl mb-5 items-center justify-center"/>
            
             <Label text="Already have an account" className="italic"/>
             <LinkComponent className="text-blue-700" to="/login" text="login" underline/>
            </div>
           


        </div>


    );

}
export default SignUp;