import React from 'react'

function About() {
  return (
  <>
    <section
  id="about"
  className="min-h-screen flex items-center justify-center relative px-6"
>
  <div className=" backdrop-blur-md rounded-2xl shadow-2xl p-12 max-w-4xl text-center">
   
    <h2 className="text-5xl font-extrabold mb-8 text-purple-200">
      About Me
    </h2>
    
    <p className="text-xl text-gray-300 leading-relaxed">
      Hi, I’m <span className="font-semibold text-purple-50">Payal</span>!  
      Currently pursuing <span className="font-semibold">B.Tech</span> and deeply passionate about 
      <span className="font-semibold text-pink-500"> web development</span>.  
      I love building creative projects, experimenting with magical UI effects, and sharing knowledge with my coding community.
    </p>
  </div>
</section>
<div className="h-1 w-3/4 mx-auto bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 rounded-full mb-20"></div>
  </>

  )
}

export default About
