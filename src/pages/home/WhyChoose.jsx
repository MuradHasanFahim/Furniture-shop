import React from 'react'
// import btnicon from '../../assets/button-icon.png'

import Button from '../../components/Button'

const WhyChoose = () => {
  return (
    <section className='max-w-screen-2xl conatainer mx-auto py-6 px-4'>
        <div className='my-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-center gap-8  text-left'>
           <div>
              <h2 className='font-bold text-4xl'>Why<br/>Choosing Us</h2>
           </div>
           <div>
            <h3 className=' text-2xl font-bold mb-3'>Luxury facilities</h3>
            <p className='mb-2'>The advantage of hiring a workspace with us is that gives you comfortable service and all-around facilities. </p>
            <Button text="More info"/>
           </div>

           <div>
            <h3 className=' text-2xl font-bold mb-3'>Affordable price</h3>
            <p className='mb-2'>You can get a workspace of the highst quality at an affordable price and still enjoy the facilities that are oly here. </p>
            <Button text="More info"/>
           </div>

           <div>
            <h3 className=' text-2xl font-bold mb-3'>Many Choicess</h3>
            <p className='mb-2'>We provide many unique work space choices so that you can choose the workspace to your liking. </p>
            <Button text="More info"/>
           </div>

        </div>
    </section>
  )
}

export default WhyChoose