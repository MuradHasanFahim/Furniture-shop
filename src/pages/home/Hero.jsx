import React from 'react'
import BannerImg from '../../assets/banner.png'
import { FaSearch } from "react-icons/fa";
import TooltipButton from '../../components/TooltipButton'
const Hero = () => {
  return (
    <section className='  h-screen relative bg-cover bg-center text-white' style={{backgroundImage:`url(${BannerImg})`}}>

        <div className='md:pt-42 px-2 pt-24 text-center space-y-5 md:w-1/2 mx-auto'>
            <h1 className='text-4xl lg:text-6xl px-2 font-medium lg:leading-tight leading-snug'>Make your interior more minimalistic & modern</h1>
            <p className='text-2xl font-normal lg:width:1/2 mx-auto '>Turn your room with panto into a lot more minimalist and modern with ease and speed</p>

            <div className='relative inline-block z-10'>
                <input type="text" placeholder='Seach furniture' className='w-full md:w-80 px-6 py-2 bg-white/25 placeholder:text-white rounded-full border-gray-300 focus:outline-none'/>

                <div className='absolute right-3 top-1/2 transform -translate-y-1/2 rounded-full cursor-pointer text-amber-500'>
                <FaSearch />
                </div>
            </div>

        </div>
      

        <div className='hidden xl:block absolute bottom-40 left-24'>
            <TooltipButton position='bottom' />
        </div>

        <div className='hidden xl:block absolute bottom-52 left-96'>
            <TooltipButton position='bottom' />
        </div>

        <div className='hidden xl:block absolute bottom-24 right-[820px]'>
            <TooltipButton position='bottom' />
        </div>

        
        
    </section>
    
    
  )
}

export default Hero