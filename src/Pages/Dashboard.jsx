import React from 'react'
import { useState } from 'react';
import Navbar from '../Components/Navbar.jsx';
import Sidebar from '../Components/Sidebar.jsx';
import ProjectCard from '../Components/ProjectCard.jsx';
import NewProjectCard from '../Components/NewProjectCard.jsx';
import { Plus } from 'lucide-react';

const Dashboard = () => {

  const [showModal, setShowModal] = useState(false)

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
              <ProjectCard />


               <button onClick={() => setShowModal(true)} className="fixed bottom-6 right-6 bg-yellow-400 hover:bg-[#0891b2] text-white px-4 py-2 cursor-pointer rounded-full shadow-lg transition flex gap-2 items-center"><Plus size={20} />New project</button>

          </div>
      </div>

            {/* Popup form */}
      {showModal && <NewProjectCard onClose={() => setShowModal(false)} />}
    </div>
  )
}

export default Dashboard