import React from 'react'

function About() {
  return (
  <>
    <section
  id="about"
  className="min-h-screen flex items-center justify-center relative px-6"
>
  <div className=" backdrop-blur-md rounded-2xl shadow-2xl p-12 max-w-4xl text-center">
   
     <h2 className="text-3xl font-bold text-white mb-6">About Me</h2>
    <p className="text-lg text-gray-200 mb-4">
      I’m a passionate Full‑Stack Web Developer skilled in React, Node.js, Express, 
      MongoDB, MySQL, and Spring Boot. I love building impactful apps with clean UI 
      and efficient backend logic.
    </p>
    <p className="text-lg text-gray-200 mb-4">
      Alongside web development, I have a strong background in Java and Data Structures 
      & Algorithms. I’ve solved over <span className="text-pink-400 font-semibold">150+ LeetCode problems</span>, 
      which sharpened my analytical thinking and debugging skills.
    </p>
    <p className="text-lg text-gray-200">
      My goal is to combine technical expertise with creative design to deliver 
      professional, user‑friendly solutions for clients and recruiters.
    </p>
  </div>
</section>
<div className="h-1 w-3/4 mx-auto bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 rounded-full mb-20"></div>
  </>

  )
}

export default About
