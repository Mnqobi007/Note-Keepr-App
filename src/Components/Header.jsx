import React from 'react'
import { FaArrowRight } from 'react-icons/fa';
import { FaPencil } from 'react-icons/fa6';

const Header = () => {
  return (
    <div className='fixed z-10 w-full backdrop-blur-2xl flex justify-between items-center px-4 py-3 sm:px-20 xl:px-32 top-0'>
        <h1 className='font-Henny-Penny text-4xl flex items-center gap-2 cursor-pointer'><FaPencil className='text-2xl'/>Kepper</h1>
        <nav>
            <a href="#" className='flex items-center gap-2 bg-yellow-400 px-4 py-2 rounded-[30px] text-white hover:bg-yellow-500 transition'>Get Started <FaArrowRight/></a>
        </nav>
    </div>
  )
}


export default Header