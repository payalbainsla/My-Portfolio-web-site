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
   className="min-h-screen flex items-center justify-center relative px-6 overflow-hidden"
   >
     <div 
      ref={homeRef} 
      className="flex h-screen justify-center items-center gap-20 px-10"
    >
      {/* Text content (Left side) */}
      <div className="max-w-lg text-left">
        <h1 className="home-name text-4xl font-extrabold bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-500 bg-clip-text text-transparent">
          PAYAL BAINSLA
        </h1>
        <p className="home-desc mt-4 text-lg text-white leading-relaxed">
          I am a passionate web developer with expertise in React, Tailwind CSS, and JavaScript.
        </p>
        <p className="home-desc mt-2 text-lg text-white leading-relaxed">
          I create responsive and user-friendly websites that provide an exceptional user experience.
        </p>
        <p className="home-desc mt-2 text-lg text-white leading-relaxed">
          With a strong focus on clean code and modern design principles, I strive to deliver high-quality solutions.
        </p>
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
   </section>
    <div className="h-1 w-3/4 mx-auto bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 rounded-full"></div>

   </>
  );
}

export default Home;
