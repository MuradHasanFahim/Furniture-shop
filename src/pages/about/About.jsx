import React from 'react'
import aboutBgImg from "../../assets/about-background.jpg"
// import Expricences from '../home/Expricence.jsx'
// import Experience from './Experience.jsx'
import Experience from '../home/Experience.jsx'

const About = () => {
  return (
    <section className="w-full"> 
      {/* Banner */}
      <div
        className="w-full h-[60vh] min-h-[400px] bg-no-repeat bg-cover bg-center flex items-center justify-center text-white relative"
        style={{ backgroundImage: `url(${aboutBgImg})` }}
      >
        <div className="absolute inset-0 bg-black/30"></div> {/* Overlay for better text contrast */}
        <h1 className="text-4xl md:text-5xl font-bold relative z-10 px-4 text-center">
          About Us
        </h1>
      </div>
      
     <Experience/>
    </section>
  )
}

export default About