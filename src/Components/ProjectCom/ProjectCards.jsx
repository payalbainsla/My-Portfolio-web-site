import React from 'react'

function ProjectCards({ img, title, Description}) {
  const viewProject = () => {
    window.open("https://github.com/payalbainsla/ThirtySixStudios", "_blank")
  }
  return (
    <div className=" h-90 w-80 p-10 text-center flex flex-col gap-3 justify-center align-center bg-gradient-to-r from-pink-500 via-pink-630 to-pink-600 backdrop-blur-md  rounded-lg ">
    <img src={img} alt="project review" className="w-60 h-80 rounded-xl shadow-lg hover:scale-105 transition-transform duration-300" />
    <h3 className="text-white text-2xl font-bold">{title}</h3>
    <button onClick={viewProject} className="h-30 ml-5 w-50 font-bold text-white bg-red-900 rounded-lg">View Project</button>
      
    </div>
  )
}

export default ProjectCards
