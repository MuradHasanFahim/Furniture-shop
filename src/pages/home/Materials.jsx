import React from 'react'
import Button from '../../components/Button'

import MaterialImg1 from '../../assets/material1.png'
import MaterialImg2 from '../../assets/material2.png'
import MaterialImg3 from '../../assets/material3.png'


const Materials = () => {
  return (
    <section className='section-container my-24 flex flex-col md:flex-row justify-between items-center md:gap-20 gap-8 px-16'>
       
       <div className='md:w-1/2 mx-auto'>
        <h3 className=' uppercase font-bold text-lg text-amber-500 mb-4'>MATERIALS</h3>
        <h2 className='font-bold text-4xl md:w-1/2 mb-4'>Very Serious Materials For Making Furniture</h2>
        <p className='mb-5 lg:w-1/2'>You dont have to worry about the result because all of these interiors are made by the people who are professionals in their fields with an elegant and lucurious style and with premium quality materials</p>
        <Button text='more info'/>
       </div>

       <div className='md:w-1/2  grid grid-cols-2 md:items-end items-center'>
        <div >
            <img src={MaterialImg1} alt="" />
            <img src={MaterialImg2} alt="" />

        </div>
        <img src={MaterialImg3} alt="" className='w-full h-[541px]' />
        <div>

        </div>
       </div>

    </section>
  )
}

export default Materials