import React from 'react'


const Hero = () => {
  return (
    <div className='relative px-4 sm:px-20 xl:px-32 min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 flex flex-col justify-center items-center text-center'>

        <div className='mb-6'> 
           <h1 className='font-Outfit text-3xl sm:text-5xl md:text-6xl 2xl:text-7xl font-semibold leading-[1.2]'>Organize Notes effortlessly <br /> with <span className='font-Nosifer font-light bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 bg-clip-text text-transparent'>Keeper</span></h1>
           <p className='font-Outfit mt-4 max-w-xs sm:max-w-lg 2xl:max-w-xl m-auto max-sm:text-xs text-gray-600'>A simple, clean, and fast note app that helps you focus on what matters. <br /> Write it down. Keep it forever.</p>
        </div>

        <div className='flex justify-center flex-wrap gap-4 text-sm max-sm:text-xs'>
          <button className='bg-yellow-400 px-8 py-3 rounded-[30px] cursor-pointer font-Outfit font-semibold'>Take A Note</button>
          <button className='px-8 py-3 border rounded-[30px] cursor-pointer font-Outfit font-semibold'>Watch Demo</button>
        </div>

        <div className='mt-4'>
          <p className='text-gray-600 font-Outfit max-w-xs sm:max-w-lg 2xl:max-w-xl m-auto max-sm:text-xs'>Trusted by thousands of students and creators.</p>
        </div>
    </div>
  )
}

export default Hero