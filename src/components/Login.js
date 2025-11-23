import React, { useState } from 'react'
import Header from './Header'

const Login = () => {

  const[isSignInForm,setIsSignInForm]=useState(true);

  const toggleSignInForm=()=>{
    setIsSignInForm(!isSignInForm);
  }


  return (
    <div>
      <Header />

    <div className='absolute'>
      <img src= "https://assets.nflxext.com/ffe/siteui/vlv3/6fd9d446-cd78-453a-8c9c-417ed3e00422/web/IN-en-20251117-TRIFECTA-perspective_2fe4e381-977f-49fd-a7f4-1da0bcf09429_small.jpg" alt='Logo' />
      


      </div>


<form className='w-3/12 absolute p-12 bg-black my-36 mx-auto right-0 left-0 text-white rounded-lg bg-opacity-80'>

<h1 className="font-bold text-3xl py-4">{isSignInForm ? "Sign In" : "Sign Up"}</h1>

      {!isSignInForm && ( <input type='text' placeholder='Full Name' className='p-4 my-4 w-full bg-gray-700 bg-opacity-80'/>)}





        <input type='text' placeholder='Email Address' className='p-4 my-4 w-full bg-gray-700 bg-opacity-80'/>



         <input type='password' placeholder='Password' className='p-4 my-4 w-full bg-gray-700 bg-opacity-80'/>



         <button className='p-4 my-6 bg-red-700 '>{isSignInForm ? "Sign In" : "Sign Up"}</button>




         <p className='py-4 cursor-pointer' onClick={toggleSignInForm}>{isSignInForm ? "New to Netflix? Sign Up Now" : "Already registered? Sign In Now."}</p>



      </form>

    </div>
  )
}

export default Login
