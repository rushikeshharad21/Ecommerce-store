import React, { useRef } from 'react';
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useTypewriter, Cursor } from "react-simple-typewriter";
import Img from "../../public/ki.jpg" // Adjust path if your image moves

const Home = () => {
  const ref = useRef();
  const [text] = useTypewriter({
    words: ["Hello friends "],
    loop: true
  });

  useGSAP(() => {
    gsap.from(".left-side", {
      x: -60,
      duration: 1.2,
      opacity: 0,
      ease: "power3.out"
    });
    gsap.from(".right-side", {
      x: 60,
      duration: 1.2,
      opacity: 0,
      ease: "power3.out"
    });
    gsap.from(".mk",{
      y:-90,
      duration:3,
      opacity:0
    })
  }, { scope: ref });

  return (
    <div ref={ref} className="flex flex-col md:flex-row items-center justify-between gap-10 px-6 md:px-20 py-10 md:py-0 md:h-[calc(100vh-64px)]">
      
      {/* Left Side */}
      <div className="left-side text-white text-center md:text-left max-w-xl">
        {/* Modernized with tracking-tight, drop shadow, and a clean modern sans-serif feel */}
        <p style={{ fontSize: "2.75rem", marginBottom: "12px", fontWeight: "800" }} className="tracking-tight text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.15)]">
          {text}
          <Cursor cursorColor='pink'/>
        </p>
        
        <p className="text-3xl md:text-4xl font-extrabold tracking-wide text-shadow-amber-50 bg-clip-text  drop-shadow-xs standard-subtitle-fix">
          welcome, to my <span className="mk text-green-900">Ecommerce</span> <span className='text-purple-200 text-shadow-2xs'>website</span>
        </p>
      </div>
      
      {/* Right Side - Profile Image */}
      <div className="right-side flex items-center justify-center p-6">
        <div className="p-4 bg-white/10 backdrop-blur-xl rounded-full border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-transform duration-500 hover:scale-105 hover:rotate-2">
          <div className="h-52 w-52 md:h-64 md:w-64 rounded-full p-2 bg-linear-to-br from-red-600 via-purple-600 to-blue-500 shadow-inner">
            <img
              src={Img}
              className="h-full w-full object-cover rounded-full border-2 border-white/10"
              alt="Profile"
            />
          </div>
        </div>
      </div>

    </div>
  );
};

export default Home;