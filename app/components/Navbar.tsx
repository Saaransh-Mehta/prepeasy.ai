import { Button } from '@/components/ui/button'
import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <div className='flex bg-neutral-100 rounded-xl p-4 mt-2 flex-row justify-between items-center border border-neutral-200'>
        <div className='text-2xl font-bold text-black/80 ml-6'>PrepEase</div>
        <div className="hidden md:flex navItems">
            <ul className='flex gap-6 text-black/80'>
                {
                    navItems.map((items,index)=>{
                        return(
                            <Link className='cursor-pointer' key={index} href={items.link}>{items.name}</Link>
                        )
                    })
                }
            </ul>
        </div>
        <div className="navButtons">
            <Link href="/register" className='mr-6'><Button variant="ghost" className='text-black/80 cursor-pointer'>Sign Up</Button></Link>
            <Link href="/login"><Button className='bg-black/80 text-white'>Log In</Button></Link>
        </div>
    </div>
  )
}

export default Navbar


const navItems = [
    {
        name:"Solutions",
        link:"/solutions"
    },{
        name:"Resources",
        link:"/resources"
    },{
        name:"Pricing",
        link:"/pricing"
    },{
        name:"PrepEase.AI",
        link:"/prepeaseai"
    }
]