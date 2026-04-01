import React, { useEffect } from 'react';
import gsap from "gsap";
function Contact() {

  useEffect(()=> {
    gsap.to(".linkedin-icon", {
      y:10,
      repeat: -1,
      yoyo: true,
      duration: 2,
      ease: "power1.inOut"
    });

    gsap.to(".twitter-icon", {
      x: 10,
      repeat: -1,
      yoyo: true,
      duration: 2,
      ease: "power1.inOut"
    });

    gsap.to(".github-icon", {
      x: 10,
      repeat: -1,
      yoyo: true,
      duration: 2,
      ease: "power1.inOut"
    });
  }, [])

  return (
    <section id="contact" className="min-h-screen flex items-center justify-center px-6">
      <div className="h-100 w-200 backdrop-blur-md rounded-2xl shadow-2xl p-12 max-w-4xl text-center flex flex-col gap-10 mt-30 mb-30">
        
        <h2 className="text-2xl font-bold text-white">Get in Touch</h2>
        
        {/* Social Icons */}
        <div className="flex justify-center gap-30">
          {/* LinkedIn */}
          <div>
            <a 
            href="https://www.linkedin.com/in/payal-bainsla-723a2005j" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <img 
              src="https://cdn-icons-png.flaticon.com/512/174/174857.png" 
              alt="LinkedIn" 
              className="linkedin-icon w-16 h-16 hover:scale-110 transition-transform"
            />
          </a>
          <p className="pt-5">LinkedIn</p>
          </div>

          {/* Twitter */}
          <div>
            <a
          href="https://x.com/home"
          target="_blank"
          rel="noopener noreferrer"
          >
            <img 
            src="https://cdn-icons-png.flaticon.com/512/733/733579.png"
            alt="Twitter"
            className="twitter-icon w-16 h-16 hover:scale-110 transition-transform"
            />
          </a>
          <p className="pt-5">Twitter</p>
          </div>

          {/* GitHub */}
         <div>
           <a 
            href="https://github.com/payalbainsla" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <img 
              src="https://cdn-icons-png.flaticon.com/512/25/25231.png" 
              alt="GitHub" 
              className="github-icon w-16 h-16 hover:scale-110 transition-transform"

            />
          </a>
          <p className="pt-5">GitHub</p>
         </div>
        </div>

        {/* Email */}
        <p className="text-white mt-6">
          📧 Email me at: 
          <a 
            href="mailto:payalbainsla@gmail.com" 
            className="text-blue-300 font-semibold hover:underline ml-2"
          >
            payalbainsla@gmail.com
          </a>
        </p>
      </div>
    </section>
  );
}

export default Contact;
