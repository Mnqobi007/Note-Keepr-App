import React from 'react'
import Navbar from '../Components/Navbar.jsx';
import Sidebar from '../Components/Sidebar.jsx';

const Dashboard = () => {
  return (
 <div className="min-h-screen bg-black text-white flex flex-col">
      {/* Top Navbar */}
      <Navbar />

      {/* Bottom section (Sidebar + Main content) */}
      <div className="flex flex-1 pt-[64px]">
          {/* Sidebar (left) */}
          <Sidebar />

          {/* Main Content (right) */}
          <div className="flex-1 p-6 bg-[#0e0e0e] ml-50">
              <h1 className="text-2xl text-white font-bold mb-4">My Projects</h1>
              <p className="text-gray-400">This is where your project cards will go.</p>
          </div>
      </div>
    </div>
  )
}

export default Dashboard