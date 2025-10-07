'use client'
import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'

const page = () => {
  return (
    <div className='flex flex-col max-w-7xl mx-auto justify-center items-center '>
      <div className="navbar z-20 w-full">
      <Navbar/>
      </div>
      <div className="hero-section relative w-full">
        
        <div className="absolute left-0 top-0 bottom-0 w-px bg-gray-300/80 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-px bg-gray-300/80 pointer-events-none" />
        
        <Hero/>
      </div>
    </div>
  )
}

export default page
