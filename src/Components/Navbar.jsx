import React from 'react'
import { FaArrowRight } from 'react-icons/fa';
import { FaPencil } from 'react-icons/fa6';
import { FaSearch } from 'react-icons/fa';
import { Settings } from 'lucide-react';
import { User } from 'lucide-react';
import { LogOut } from 'lucide-react';

function Navbar() {
  return (
    <nav>
      <div className='fixed z-10 w-full backdrop-blur-2xl flex justify-between items-center px-4 py-3 sm:px-0 xl:px-6 top-0 bg-black/90 border-b border-gray-800'>
        <h1 className='font-Henny-Penny text-2xl flex items-center gap-2 cursor-pointer text-[#FACC15]'><FaPencil className='text-xl text-[#FACC15]'/>Kepper</h1>
        <nav>
          <div className='flex items-center gap-10'>
            <div className='flex items-center gap-3'>
                <div className='flex items-center  gap-2 px-3 py-1 rounded-[30px] bg-gray-800'>
                    <FaSearch size={16} className='text-gray-400'/>   
                    <input type="text" placeholder='Seach projects..' className='outline-none w-full bg-transparent text-sm text-gray-300' />
                </div>
                <FaSearch size={16} className='text-gray-400'/>
            </div>    

                <a href="#" className='text-white flex items-center gap-2'><Settings size={16}/>Settings</a>
                
                <div className='flex items-center gap-6'>
                    <User size={16} className='text-gray-400'/>
                    <a href="#" className='text-red-400 flex items-center gap-2 border border-gray-800 px-3 py-1 rounded-md'><LogOut className='text-red-400' size={16}/>Logout</a>
                    <img
                    src="https://i.pravatar.cc/50"
                    alt="Profile"
                    className="w-10 h-10 rounded-full border-2 border-gray-700 cursor-pointer hover:border-yellow-400 transition"
                    />                    
                </div>
            </div>    
        </nav>
      </div>
    </nav>
  );
}

export default Navbar;
