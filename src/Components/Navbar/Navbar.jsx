import { gsap } from "gsap";
import { useEffect, useRef } from "react";
import "./Navanimation";

function Navbar() {
  const navRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Step 1: Animate heading
      tl.from(".animated-text", {
       y: -30,
       opacity:0,
       duration: 2,
       delay: 0.8,
      });

      // Step 2: Animate nav links sequentially
      tl.from(".nav-link", {
       y: -30,
       opacity:0,
       duration:2,
       stagger: 0.3,
    
      }, "-=0.3"); 
      // "-=0.3" means links start slightly before heading finishes
    }, navRef);

    return () => ctx.revert(); // cleanup
  }, []);

  return (
    <nav
      ref={navRef}
      className="sticky top-0 w-full gap-6 justify-between items-center p-4 text-white flex shadow-lg z-50 animated-gradient"
    >
      <h1 className="animated-text text-2xl font-extrabold">
        Payal Bainsla
      </h1>

      <ul className="flex gap-6">
        <li><a href="#home" className="nav-link text-lg hover:text-purple-900 transition-colors duration-300">Home</a></li>
        <li><a href="#about" className="nav-link text-lg hover:text-purple-900 transition-colors duration-300">About</a></li>
       <li><a href="#skills" className="nav-link text-lg hover:text-purple-900 transition-colors duration-300">Skills</a></li>
        <li><a href="#projects" className="nav-link text-lg hover:text-purple-900 transition-colors duration-300">Projects</a></li>
        <li><a href="#resume" className="nav-link text-lg hover:text-purple-900 transition-colors duration-300">Resume</a></li>
        <li><a href="#certificates" className="nav-link text-lg hover:text-purple-900 transition-colors duration-300">Certificates</a></li>
        <li><a href="#contact" className="nav-link text-lg hover:text-purple-900 transition-colors duration-300">Contact</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;
