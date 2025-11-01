import React from 'react'

const NewProjectModal = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
      <div className="bg-gray-800 p-6 rounded-xl w-96 shadow-lg relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-white"
        >
          ✕
        </button>

        <h2 className="text-xl font-semibold mb-4 text-[#06B6D4]">Create New Project</h2>

        <form className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Project title"
            className="p-2 rounded bg-gray-700 text-white outline-none focus:ring-2 focus:ring-[#06B6D4]"
          />
          <textarea
            placeholder="Project description"
            className="p-2 rounded bg-gray-700 text-white outline-none focus:ring-2 focus:ring-[#06B6D4]"
          ></textarea>
          <button
            type="submit"
            className="bg-[#06B6D4] hover:bg-[#0891b2] p-2 rounded text-white font-semibold"
          >
            Create
          </button>
        </form>
      </div>
    </div>
  )
}

export default NewProjectModal
