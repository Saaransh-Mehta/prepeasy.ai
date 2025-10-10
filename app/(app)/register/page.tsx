"use client"
import CustomInput from '@/app/components/Input'
import { Button } from '@/components/ui/button'
import React, { useRef, useState } from 'react'
import doodleImg from '@/public/doodle.png'
import Link from 'next/link'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import toast,{Toaster} from 'react-hot-toast'

const page = () => {
    const router = useRouter()
    const inputRef = useRef(null)
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")
    const [confirmPassword,setConfirmPassword] = useState("")
    const success = ()=> toast.success("Registered Successfully")
    const error = (err:string)=> toast.error(err)

    const handleSubmit = (e:React.FormEvent) => {
        e.preventDefault()
        const response = axios.post('/auth/register',{
            email,password,confirmPassword
        }).then((res)=>{
            if(res.status === 201){
                router.push('/login')
                success()
            }
        }).catch((err)=>{
            error(err.response.data.message)
        })
        

    }
    return (
    <div className='min-h-screen max-w-7xl mx-auto flex justify-center items-center register-section '>
        <Toaster position='top-center'/>
        <div className="register-box border border-neutral w-full rounded-xl p-6 md:p-10 shadow-lg flex flex-row justofy-between gap-6 md:gap-10">
            <div className="left-section md:max-w-[50%] flex flex-col">
                <div className="left-section-head">
                <h1 className='text-2xl font-semibold rubik'>Create your PrepEase.com <br /> account</h1>
                <p className='text-neutral-500 mt-2'>Free for individulals. Team pricing for <br /> collaborative works</p>
                </div>
                <div className="register-form flex flex-col gap-2 p-4">
                <form className='flex flex-col gap-4 rounded-xl p-4 w-full md:w-96' >
          <div className="email flex flex-col justify-start  gap-2 p-4">
            <div className="email-section flex flex-col gap-1">
          <label className='text-sm'>Email: </label>
            <CustomInput ref={inputRef} value={email} onChange={(e)=>setEmail(e.target.value)} className=''/>
            </div>
            <div className="password-section">
            <label className='text-sm'>Password: </label>
            <CustomInput ref={inputRef} value={password} onChange={(e)=>setPassword(e.target.value)} type='password' className=''/>
            </div>
            <div className="confirm-password-section">
            <label className='text-sm'>Confirm Password: </label>
            <CustomInput value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)} ref={inputRef} type='password' className=''/>
            </div>
            <div className="register-button mt-3 mb-2">
                <Button onClick={handleSubmit} className='w-full'>Register</Button>
            </div>
            <hr />
            <div className="login-google-button mt-3">
                <Button variant={'outline'} className=' w-full'> <svg  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="currentColor"  className="icon icon-tabler icons-tabler-filled icon-tabler-brand-google"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 2a9.96 9.96 0 0 1 6.29 2.226a1 1 0 0 1 .04 1.52l-1.51 1.362a1 1 0 0 1 -1.265 .06a6 6 0 1 0 2.103 6.836l.001 -.004h-3.66a1 1 0 0 1 -.992 -.883l-.007 -.117v-2a1 1 0 0 1 1 -1h6.945a1 1 0 0 1 .994 .89c.04 .367 .061 .737 .061 1.11c0 5.523 -4.477 10 -10 10s-10 -4.477 -10 -10s4.477 -10 10 -10z" /></svg>Register With Google</Button>
            </div>
            </div>
            </form>

                </div>

                <div className="already-have-account flex flex-col justify-start  mx-auto mt-5">
                    <Link className='text-black/70 text-sm rubik font-light' href={'/login'}>Already have an account ? <span className='text-black/90'>SignIn</span></Link>
                    <p className='text-black/70 text-sm rubik font-light'>By this you are agreeing to out terms and conditions</p>
                </div>
                
                
                
            </div>
            <div className="right-section md:w-[50%] hidden md:flex justify-end items-center">
                <div className="image-section">
                    <img className='h-[500px]' src={doodleImg.src} alt="" />
                </div>
            

            </div>
        </div>
    </div>
  )
}

export default page
