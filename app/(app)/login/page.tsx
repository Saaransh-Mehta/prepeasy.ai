"use client"
import CustomInput from '@/app/components/Input'
import React,{useRef, useState} from 'react'

const page = () => {

  const inputRef = useRef<HTMLInputElement>(null);
  const [email,setEmail] = useState("")



  return (
    <>
    <div className="company-name flex justify-center items-center text-2xl">PrepEase.com</div>
    <div className=' flex flex-col justify-center items-center gap-5 border bg-white border-neutral-100 h-full '>
      <div className="login-center">
        <h1 className='text-2xl tracking-wide'>LOGIN</h1>
      </div>
      <div className="form-section flex flex-row items-center gap-4">
        <label className='font-semibold' htmlFor="email">Email :</label>
        <CustomInput ref={inputRef} name='email' type="email" placeholder='Enter your email' className='w-72' onChange={(e)=>setEmail(e.target.value)}/>  
      </div>
      </div>
    </>
  )
}

export default page
