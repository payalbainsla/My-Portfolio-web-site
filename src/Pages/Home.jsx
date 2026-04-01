import { gsap } from "gsap";
import { useEffect, useRef } from "react";
import payal from "../assets/payal.JPG.jpeg";

function Home() {
  const homeRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Step 1: Image circle
      tl.from(".profile-circle", {
        scale: 0.5,
        opacity: 0,
        duration: 1.5,
      });

      // Step 2: Name
      tl.from(".home-name", {
        y: 30,
        opacity: 0,
        duration: 1,
      });

      // Step 3: Description lines one by one
      tl.from(".home-desc", {
        y: 20,
        opacity: 0,
        duration: 1,
        stagger: 0.4,
      });
    }, homeRef);

    return () => ctx.revert();
  }, []);

  return (
   <>
   <section id="home"
   className="min-h-screen flex items-center justify-center relative px-6 overflow-hidden ">
    <div className="backdrop-blur-md rounded-3xl shadow-2xl p-12 max-w-6xl flex flex-col items-center justify-center mt-30 mb-30">
     <div 
      ref={homeRef} 
      className="flex h-screen justify-center items-center gap-20 px-10"
    >
      {/* Text content (Left side) */}
      <div className="max-w-lg text-left">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
    Hi, I'm Payal Bainsla
  </h1>
  <h2 className="text-2xl md:text-3xl text-pink-400 font-semibold mb-6">
    Full‑Stack Web Developer | Java & DSA Enthusiast
  </h2>
  <p className="text-lg md:text-xl text-gray-200 max-w-2xl">
    I build scalable web applications using React, Node.js, Express, and MongoDB. 
    With a strong foundation in Java and Data Structures & Algorithms, I’ve solved 
    150+ problems on LeetCode, sharpening my problem‑solving and backend logic skills.
  </p>
  <a href="#projects" className="mt-8 bg-pink-500 text-white px-6 py-3 rounded-lg hover:bg-pink-700 transition pt-2 inline-block  font-semibold ">
    View My Work
  </a>
      </div>

      {/* Rotating border + image (Right side) */}
      <div className="profile-circle relative w-72 h-72 flex items-center justify-center">
        {/* Rotating gradient border */}
        <div className="absolute inset-0 rounded-full border-4 border-purple-900 animate-spin-slow bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-500"></div>
        
        {/* Fixed image */}
        <img 
          src={payal} 
          alt="profile" 
          className="rounded-full h-full w-full object-cover relative z-10"
        />
      </div>
      
    </div>
    </div>
   </section>
    <div className="h-1 w-3/4 mx-auto bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 rounded-full mt-10px"></div>

   </>
  );
}

export default Home;
