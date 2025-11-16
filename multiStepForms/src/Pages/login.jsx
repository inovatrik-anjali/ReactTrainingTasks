import React, { useState } from "react";
import Button from "../ResuableComponents/Button";
import Input from "../ResuableComponents/Input";
import Label from "../ResuableComponents/label";
import { FaEnvelope, FaEye, FaEyeSlash, FaFacebook, FaGoogle, FaInstagram,FaArrowRight } from "react-icons/fa";
import bgImage from "../image/glassmorphism.jpeg";
import LinkComponent from "../ResuableComponents/Link";
import { useNavigate } from "react-router-dom";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const[username,setUsername]=useState("");
  const[password,setPassword]=useState("");
  const[error,setError]=useState("");
  const navigate=useNavigate();

  const handleLogin = (e) =>{
    e.preventDefault();

    //basic validation
    if(!username || !password)
    {
      setError("please fill username and and password");
      return;
    }

    if(username=== "admin@gmail.com" && password=== "admin@1234")
      {
       localStorage.setItem("logged","true");
       navigate("/UserDashboard");
      }
      else
        {
          setError("invalid Username and password");
          setUsername("");
          setPassword("");
        }

    };

  

  return (
    <div
      className="flex items-center justify-center min-h-screen bg-cover bg-center bg-no-repeat px-4"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
     
    <form onSubmit={handleLogin}>

      <div
        className="
          flex flex-col shadow-lg items-center justify-center gap-2 
          p-4 sm:p-6 md:p-5 lg:p-8   
          bg-white/30 backdrop-blur-lg border border-white/40 rounded-2xl 
          w-[90%] max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg
        "
      >
         
       
        <Label
          text="Login"
          className="text-white text-2xl sm:text-3xl mb-5 font-bold text-center"
        />

        
        <Input
          type="text"
          value={username}
          onChange={(e)=>setUsername(e.target.value)}
          placeholder="Email ID"
          leftIcon={<FaEnvelope />}
          required
          pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$"
          errorMessage="please enter a valid email address"
          className="w-72 sm:w-80 h-12 border rounded-lg  bg-white mb-4"
        />

        
        <Input
          type={showPassword ? 'text' : 'password'}
          placeholder="Password"
          rightIcon={showPassword ? <FaEye /> : <FaEyeSlash />}
          onRightIconClick={() => setShowPassword(!showPassword)}
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          required
          pattern="^.{10,}$"
          errorMessage="password  must have 10  charaters"
          className="w-72 sm:w-80 h-12 border rounded-lg bg-white mb-5"
        />

        {/* Login */}
        <Button
        type="submit"
          text="Login In"
         
          variant="btn btn-outline btn-primary"
          className="w-48 sm:w-60 h-10 flex items-center justify-center bg-white text-black font-semibold italic rounded-lg hover:bg-gray-200 transition"
        />

        <Label text="OR login with" 
        className="text-sm text-white italic mt-4" />


        <div className="flex flex-row items-center gap-4 mt-2">
           
          <Button
            className="rounded-full text-white bg-blue-500 p-2 hover:bg-blue-600 transition"
            onClick={()=>alert("login with facebook")}
            Icon={<FaFacebook className="w-6 h-6" />}/>
          
          <Button
            className="bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 rounded-full p-2 hover:opacity-90 transition"
            Icon={<FaInstagram className="w-6 h-6 text-white" />}
             onClick={()=>alert("login with Instagram")} />

            <Button className="rounded-full bg-gray-300 " 
             onClick={()=>alert("login with google")}
            Icon={<FaGoogle className="w-6 h-6 text-black"/>}/>
            
        </div>
        <div className="flex flex-col">
             <LinkComponent className="text-black italic font-bold mt-2" 
             to="/signup"
             text="Sign Up"
             Icon={<FaArrowRight className="text-black"/>}
             IconPosition="right"
             underline/>
             </div>
         </div>
      </form>
    </div>
  );
}

export default Login;
