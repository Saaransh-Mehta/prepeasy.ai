"use client"
import CustomInput from '@/app/components/Input'
import { Button } from '@/components/ui/button';
import axios from 'axios';
import Link from 'next/link';
import React,{ReactEventHandler, useRef, useState} from 'react'
import toast,{ Toaster } from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { useUserStore } from '@/store/userStore';

const page = () => {
const {setUser,user} = useUserStore()
  const router = useRouter()
  const success = ()=> toast.success("Logged in Successfully")
  const error = (err:string)=> toast.error(err)
  const inputRef = useRef<HTMLInputElement>(null);
  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")

  const handleSubmit = async(e: React.FormEvent) => {
    e.preventDefault()
    const response = await axios.post('/auth/login',{
      email,password
    }).then((res)=>{
      if(res.status === 200){
        success()
        setUser({email:res.data.data.email,name:res.data.data.name}as any)
        setTimeout(() => {
          router.push('/main-panel')
        }, 1500);
      }
    }).catch((err)=>{
      error(err.response.data.message)
      
    })
    
  }



  return (
    <>
    <div className='md:max-w-7xl w-full min-h-screen mx-auto flex flex-col justify-center items-center '>
      <Toaster position='top-center'/>
      <div className="logo-head">
        <h1 className='font-semibold text-2xl mb-32 '>PrepEase.com</h1>
      </div>
      <div className="login-head mb-20">
        <h1 className='text-2xl font-semibold'>Welcome Back</h1>
      </div>
      <div className="login-form">
        <form className='flex flex-col gap-4 rounded-xl border border-neutral-100 shadow-lg p-4 w-full md:w-96' >
          <div className="email flex flex-col justify-start  gap-2 p-4">
          <label className='text-sm'>Email: </label>
            <CustomInput ref={inputRef } type='email' placeholder='yourexample@email.com' value={email} onChange={(e)=>setEmail(e.target.value)} className='w-full'/>
          </div>
          <div className=" flex flex-col justify-start gap-2 p-4">
          <label className='text-sm'>Password: </label>
          <CustomInput ref={inputRef} type='password' value={password} placeholder='yourexample' onChange={(e)=>setPassword(e.target.value)} className='w-full'/>
          </div>
          <div className="submit flex justify-center items-center mt-4">
            <button onClick={handleSubmit} type='submit' className='bg-black/90 w-full text-sm font-semibold text-white px-6 py-2 rounded-lg hover:bg-black/80'>Login</button>
          </div>
          <hr />
          <div className="group-buttons flex flex-col justify-center items-center gap-4 ">

          <Button variant={'default'} className=' w-full'>              <svg  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="currentColor"  className="icon icon-tabler icons-tabler-filled icon-tabler-brand-google"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 2a9.96 9.96 0 0 1 6.29 2.226a1 1 0 0 1 .04 1.52l-1.51 1.362a1 1 0 0 1 -1.265 .06a6 6 0 1 0 2.103 6.836l.001 -.004h-3.66a1 1 0 0 1 -.992 -.883l-.007 -.117v-2a1 1 0 0 1 1 -1h6.945a1 1 0 0 1 .994 .89c.04 .367 .061 .737 .061 1.11c0 5.523 -4.477 10 -10 10s-10 -4.477 -10 -10s4.477 -10 10 -10z" /></svg>Login With Google</Button>
          <Button variant={'outline'} className='border w-full border-neutral-200 mt-2'>              <svg  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  strokeWidth="2"  strokeLinecap="round"  strokeLinejoin="round"  className="icon icon-tabler icons-tabler-outline icon-tabler-mail"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10z" /><path d="M3 7l9 6l9 -6" /></svg>Login With Email</Button>
          </div>

        </form>
        <div className="do-not-have-account flex justify-center items-center mx-auto mt-10">
          <Link href={'/register'} className='text-sm font-light'>Do not have an account?</Link>
        </div>
      </div>
    </div>
    </>
  )
}

export default page
