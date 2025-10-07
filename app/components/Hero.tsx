import React from 'react'
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';


const Hero = () => {
  return (
    <div className='max-w-7xl bg-white rounded-xl ml-4 mr-4 mx-auto flex flex-col md:flex-row items-center justify-center pt-6 md:pt-20 pb-6 md:pb-20 mt-20 md:px-3 border border-neutral-200 shadow-sm'>
        <div className="left-container md:max-w-[50%] flex flex-col gap-6 pl-6 pr-6 md:pr-0 md:pl-0 mb-6 md:mb-0">
            <Badge className='font-light ' variant={'outline'}>PrepEase launch v0</Badge>
            <h1 className='text-3xl rubik md:text-5xl font-semibold  max-w-[75%]  text-black/90 leading-tight'>The Better Way To organize Your Study Mateiral</h1>
            <p className='max-w-[70%] text-black/70 rubik'>Organize your work weather it's study or work related stuff or the stuff preparing for interview organizethem in he best way you can</p>
            <Button variant={'default'} className='mr-2 flex items-center justify-center gap-2 bg-black/90 text-white hover:bg-black/80'>
              <svg  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="currentColor"  className="icon icon-tabler icons-tabler-filled icon-tabler-brand-google"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 2a9.96 9.96 0 0 1 6.29 2.226a1 1 0 0 1 .04 1.52l-1.51 1.362a1 1 0 0 1 -1.265 .06a6 6 0 1 0 2.103 6.836l.001 -.004h-3.66a1 1 0 0 1 -.992 -.883l-.007 -.117v-2a1 1 0 0 1 1 -1h6.945a1 1 0 0 1 .994 .89c.04 .367 .061 .737 .061 1.11c0 5.523 -4.477 10 -10 10s-10 -4.477 -10 -10s4.477 -10 10 -10z" /></svg>
               Sign up with Google</Button>
               <Button variant={'outline'} className='mr-2 flex items-center justify-center gap-2 border-black/90 text-black/90 hover:bg-black/5'>
               <svg  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  strokeWidth="2"  strokeLinecap="round"  strokeLinejoin="round"  className="icon icon-tabler icons-tabler-outline icon-tabler-mail"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10z" /><path d="M3 7l9 6l9 -6" /></svg>
               Sign up with Email</Button>
               <p className='font-light text-sm text-neutral-500'>No credit card required</p>
        </div>
        <div className="right-container max-w-[50%] flex">
            <DotLottieReact
                src='https://lottie.host/7354d52e-5126-4d42-8a50-aef1152c01d9/Jj2Oii7byC.lottie'
                loop
                autoplay
                
            />
        </div>
    </div>
  )
}

export default Hero
