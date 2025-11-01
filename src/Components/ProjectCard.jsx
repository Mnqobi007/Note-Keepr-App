import React from 'react'

const ProjectCard = () => {
  return (
    <div className='bg-gray-600 w-64  m-10 flex flex-col justify-between p-4 rounded-lg hover:scale-105 transition-transform cursor-pointer'>
    <div>
        <div className='flex justify-between items-start mb-4 gap-2'>
             <h2 className='text-yellow-400 text-xl break-words max-w-[9rem]'>Project Title</h2>
            <p className='bg-[#06B6D4] text-white/80 px-3 py-1 rounded-full text-xs whitespace-nowrap'>Article</p>
        </div>
 
          <img
            src="https://i.pravatar.cc/50" alt="Profile" className="w-10 h-10 rounded-full border-2 border-gray-700 cursor-pointer hover:border-yellow-400 transition mb-4">
          </img>        
      
      </div>

      <div className='flex flex-col gap-2 text-white/80'>
        <p className='text-sm'>Last Edited: June 20, 2024</p>
        <button className='bg-gray-700 rounded-lg py-2 px-3 cursor-pointer'>Edit</button>
      </div>
    </div>
  )
}

export default ProjectCard