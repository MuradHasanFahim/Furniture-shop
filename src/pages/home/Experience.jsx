import React from 'react'
import experiencesImg from '../../assets/expricences.png'
import Button from '../../components/Button'

const Experience = () => {
  return (
    <section className='section-container my-24 flex flex-col md:flex-row justify-between items-center md:gap-20 gap-8 px-20'>
       <div className='md:w-1/2 md:h-[541px]'>
        <img src={experiencesImg} alt="" className='h-full w-full' />
       </div>
       <div className='md:w-1/2 mx-auto'>
        <h3 className=' uppercase font-bold text-lg text-amber-500 mb-4'>Experiences</h3>
        <h2 className='font-bold text-4xl lg:w-1/2 mb-4'>We Provide You The Best Experience</h2>
        <p className='mb-5 lg:w-2/3'>You dont have to worry about the result because all of these interiors are made by the people who are professionals in their fields with an elegant and lucurious style and with premium quality materials</p>
        <Button text='more info'/>
       </div>
    </section>
  )
}

export default Experience