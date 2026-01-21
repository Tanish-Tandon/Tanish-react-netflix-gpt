import React, { useRef, useState } from 'react'
import Header from './Header'
import { checkValidData } from '../utils/validate';

import {  createUserWithEmailAndPassword ,signInWithEmailAndPassword} from "firebase/auth";


import {auth} from "../utils/firebase"
import { useNavigate } from 'react-router-dom';






const Login = () => {

  const[isSignInForm,setIsSignInForm]=useState(true);

  // const[errorMessage,setErrorMessage]=useState(null);

  const[errorMessage,setErrorMessage]=useState(null);
  const navigate=useNavigate();


  const email=useRef(null);
  const password=useRef(null);
  const name=useRef(null);



const handleButtonClick=()=>{
  //validate the form data

  console.log(email.current.value);
  console.log(password.current.value);
  // console.log(name.current.value);


  const message=checkValidData(email.current.value,password.current.value);
 setErrorMessage(message);


  
 if(message)return;
  //SIGN IN SIGN UP LOGIC


  if(!isSignInForm){
    //SIGN UP LOGIC



    
createUserWithEmailAndPassword(auth, email.current.value, password.current.value)
  .then((userCredential) => {
    // Signed up 
    const user = userCredential.user;
    console.log(user);
    navigate("/browse")
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    setErrorMessage(errorCode+"-"+errorMessage);
    // ..
  });





  }
  else{



    signInWithEmailAndPassword(auth, email.current.value, password.current.value)
  .then((userCredential) => {
    // Signed in 
    console.log(userCredential.user);
    navigate("/");
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    setErrorMessage(errorCode+'-'+errorMessage)
  });

  }


 



}


  const toggleSignInForm=()=>{
    setIsSignInForm(!isSignInForm);
  }


  return (
    <div>
      <Header />

    <div className='absolute'>
      <img src= "https://assets.nflxext.com/ffe/siteui/vlv3/6fd9d446-cd78-453a-8c9c-417ed3e00422/web/IN-en-20251117-TRIFECTA-perspective_2fe4e381-977f-49fd-a7f4-1da0bcf09429_small.jpg" alt='Logo' />
      


      </div>


<form onSubmit={(e)=>e.preventDefault()} className='w-3/12 absolute p-12 bg-black my-36 mx-auto right-0 left-0 text-white rounded-lg bg-opacity-80'>

<h1 className="font-bold text-3xl py-4">{isSignInForm ? "Sign In" : "Sign Up"}</h1>

      {!isSignInForm && ( <input ref={name} type='text' placeholder='Full Name' className='p-4 my-4 w-full bg-gray-700 bg-opacity-80'/>)}




        <input ref={email} type='text' placeholder='Email Address' className='p-4 my-4 w-full bg-gray-700 bg-opacity-80'/>



         <input ref={password} type='password' placeholder='Password' className='p-4 my-4 w-full bg-gray-700 bg-opacity-80'/>

         <p className='text-red-500 font-bold text-lg py-2'>{errorMessage}</p>



         <button className='p-4 my-6 bg-red-700 w-full rounded-lg ' onClick={handleButtonClick}>{isSignInForm ? "Sign In" : "Sign Up"}</button>




         <p className='py-4 cursor-pointer' onClick={toggleSignInForm}>{isSignInForm ? "New to Netflix? Sign Up Now" : "Already registered? Sign In Now."}</p>




         {/* <p className='py-4 cursor-pointer ' onClick={toggleSignInForm}>{isSignInForm ? "New to Netflix? Sign Up Now" : "OTHERWISE ALREADY REGISTERED? Sign In Now"}</p> */}





      </form>

    </div>
  )
}

export default Login
