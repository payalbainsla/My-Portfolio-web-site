import React from 'react'

function Resume() {
  const openResume = () => {
    window.open("/resume_pdf.pdf", "-blank")
  }
  return (
    <>
    <section id="resume"
    className="min-h-screen flex items-center justify-center relative px-6">
      <div className="flex flex-col justify-center backdrop-blur-md rounded-2xl shadow-2xl p-12 max-w-4xl text-center">
        <p   className=" text-white text-lg font-medium mb-4">Click on the Open My resume button and view my resume </p>
  <button onClick={openResume} className="h-15 w-50 font-semibold text-black backdrop-blur-md shadow-2xl  bg-pink-500 rounded-lg transition-all duration-300 hover:shadow-lg hover:text-white hover:bg-pink-900 active: scale-105 active:shadow-md">
    Open My Resume
  </button>
      </div>
    </section>
    <div className="h-1 w-3/4 mx-auto bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 rounded-full"></div>
    </>
  )
}

export default Resume
