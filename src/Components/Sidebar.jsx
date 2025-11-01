import React from 'react'
import { LayoutDashboard } from 'lucide-react';
import { Plus } from 'lucide-react';
import { Folder } from 'lucide-react';
import { Users } from 'lucide-react';
import { Settings } from 'lucide-react';
import { LogOut } from 'lucide-react';
import { Handshake } from 'lucide-react';



const Sidebar = () => {
  return (
  <div className='fixed left-0 top-0 h-screen w-50 bg-black text-white flex flex-col justify-between p-4'>
    <div className='flex flex-col gap-4 flex-grow mt-16 ml-[-6px]'>
      <a href="#" className='text-white flex items-center gap-2 hover:bg-gray-600 rounded-md px-2 py-1'><LayoutDashboard size={18}/> Dashboard</a>
      <a href="#" className='text-white flex items-center gap-2 hover:bg-gray-600 rounded-md px-2 py-1'>< Plus size={20}/>New Project</a>
      <a href="#" className='text-white flex items-center gap-2 hover:bg-gray-600 rounded-md px-2 py-1'>< Folder size={18}/>My Projects</a>
      <a href="#" className='text-white flex items-center gap-2 hover:bg-gray-600 rounded-md px-2 py-1'><Users size={18}/>Shared with Me</a>
      <a href="#" className='text-white flex items-center gap-2 hover:bg-gray-600 rounded-md px-2 py-1'><Handshake size={18}/>Collaboration Hub</a>
    </div> 

     <div className='flex flex-col gap-3 border-t border-gray-700 pt-4'>
      <h2 className='text-sm text-gray-400 mb-2'>MANAGEMENT</h2>
       <a href="#" className='flex items-center gap-2'><Settings size={16}/>Settings</a>
       <a href="#" className='text-white flex items-center gap-3'><LogOut className='text-white' size={16}/>Logout</a>
     </div>
    </div>
  )
}

export default Sidebar