'use client'
import React, { useState,useEffect } from 'react'
import { Progress } from '@/components/ui/progress'
const page = () => {

    const [loading,setLoading] = useState(true)

    setTimeout(()=>{
        setLoading(false)
    },5000)

  
  return (
   loading ? <ProgressBar /> : <div>
    Main Panel
   </div>
  )
}



export default page


const ProgressBar = () => {
    const [progress, setProgress] = useState(15);

    useEffect(() => {
        const timer = setTimeout(() => setProgress(89), 3000);
        return () => clearTimeout(timer);
    }, []);
    return (
        <div className='flex flex-col justify-center h-screen items-center gap-4 mt-10'>
            <h1>Creating Best Experience For You</h1>
            <Progress value={progress} className='w-96'/>
        </div>
    );
}