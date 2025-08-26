import React from 'react'
import { useRef,useEffect } from 'react';
import gsap from 'gsap';
import "./Hero.css"
import image1 from "/src/assets/image1.webp"
import image2 from "/src/assets/image2.webp"
import image3 from "/src/assets/image3.webp"
//GSAP


const Hero = () => {
  const container = useRef(null);

useEffect(() => {
  gsap.to(container.current.querySelectorAll('.image-container'), {
    ease: "expo.inOut",
    width: '100%',
    duration: 3,
    stagger: 3,
    repeat: -1,
  });
   gsap.to(container.current.querySelectorAll('h1'), {
    ease: "expo.inOut",
    top:0,
    duration:3,
    stagger: 3,
    repeat: -1,
  });
     gsap.to(container.current.querySelectorAll('h1'), {
    ease: "expo.inOut",
    top:'150px',
    duration:3,
    delay:3,
    stagger: 3,
    repeat: -1,
  },);

}); 
  return (
    <main>
      <div className="center" ref={container}>
        <div className="text">
          <h1>Nature</h1>
          <h1>Window</h1>
          <h1>House</h1>
        </div>
        <div className="image-container"id='image1'>
          <img src={image1} alt="image1" />
        </div>
        <div className="image-container" id='image2'>
           <img src={image2} alt="image2" />

        </div>
        <div className="image-container" id='image3' >
           <img src={image3} alt="image3" />

        </div>
      </div>
    </main>
  )
}

export default Hero