import { gsap } from "gsap";

     gsap.from("nav-h1", 
        { y: -30, 
        duration: 1, 
        });
        gsap.from("nav-ul-li",{
         y: -30,
         duration: 1,
         stagger: 0.3,
        })
    
