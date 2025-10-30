import React from 'react'
import { LuNotebookPen } from 'react-icons/lu';
import Threads from '../Components/Threads.jsx';

const Signup = () => {
  return (
    <div className='relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0b001a]'>
      
      {/* Background grid */}
      <div className='absolute inset-0 z-0 bg-black'>
          <Threads
          amplitude={1}
          distance={0}
          enableMouseInteraction={false}
          />
      </div>

      {/* Signup form */}
      <form
        action=""
        className='relative z-10 flex flex-col gap-6 justify-center items-center border border-white/10 p-10 rounded-3xl shadow-md font-Outfit bg-white/40 backdrop-blur-md text-white'
      >
        <div className='flex flex-col items-center'>
          <h1 className='text-2xl font-Henny-Penny'>Kepper</h1>
          <LuNotebookPen size={30} className='mt-3' />
        </div>

        <h2>Create your account</h2>

        <input
          type='text'
          placeholder='Name'
          className='w-64 p-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent'
        />

        <input
          type='email'
          placeholder='Email'
          className='w-64 p-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent'
        />

        <input
          type='password'
          placeholder='Password'
          className='w-64 p-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent'
        />

        <button type='submit' className='bg-yellow-400 px-6 py-2 rounded-[30px]'>
          Sign Up
        </button>

        <p>
          Already have an account?{' '}
          <a href="#" className='text-black hover:underline'>Log In</a>
        </p>
      </form>
    </div>
  )
}

export default Signup
