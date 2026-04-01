import React from 'react'
import thirtyss from "../assets/thirtyss.png"
import ProjectCards from "../Components/ProjectCom/ProjectCards";
function Projects() {
  return (
   <>
   <section id="projects"
   className="overflow-hidden min-h-screen flex items-center justify-center bg-transparent p-10">
   <div className="backdrop-blur-md rounded-3xl shadow-2xl p-12 max-w-6xl flex flex-col items-center justify-center mt-30 mb-30 ">
    <h2 className="text-4xl font-extrabold mb-10 text-purple-700">My Projects</h2>
     <div className="backdrop-blur-md flex flex-wrap justify-center gap-6 max-w-6xl">
    <ProjectCards 
    img={thirtyss}
    title="ThirtySIxStudios Clone"
    button="viewProject"
    />
     <ProjectCards 
    img={thirtyss}
    title="ThirtySIxStudios Clone"
    button="viewProject"
    />
     <ProjectCards 
    img={thirtyss}
    title="ThirtySIxStudios Clone"
    button="viewProject"
    />
     <ProjectCards 
    img={thirtyss}
    title="ThirtySIxStudios Clone"
    button="viewProject"
    />
     <ProjectCards 
    img={thirtyss}
    title="ThirtySIxStudios Clone"
    button="viewProject"
    />
     <ProjectCards 
    img={thirtyss}
    title="ThirtySIxStudios Clone"
    button="viewProject"
    />
    </div>
   </div>
   </section>
   <div className="h-1 w-3/4 mx-auto bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 rounded-full"></div>
   </>
  )
}

export default Projects
