import React from 'react'
import Hero from './Hero'
import WhyChoose from './WhyChoose'
import Products from '../shop/Products'
import Experience from './Experience'
import Materials from './Materials'
import Testimonial from './Testimonial'
const Home = () => {
  return (
    <>
   
    <Hero/>
    <WhyChoose/>
    <Products headline='Best Selling Products'/>
    <Experience/>
    <Materials/>
    <Testimonial/>

    

    </>
  )
}

export default Home