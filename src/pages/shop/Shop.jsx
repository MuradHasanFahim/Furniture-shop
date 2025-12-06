import React from 'react'
import bannerImg from '../../assets/Banner.png'
import Products from './Products'



const Shop = () => {
  return (
    <section className='min-h-screen '>
      <div className='w-full h-[400px] bg-cover bg-center flex items-center justify-center'style={{background:`url(${bannerImg})`}}>
       <h1 className='text-4xl font-bold text-center pt-15 text-white'>Shop our products</h1>
      </div>
      
      <Products headline='Whats is Your Choice'/>

     



    </section>
  )
}

export default Shop



// import React from 'react'

// const Shop = () => {
//   return (
//     <section className='min-h-screen'>
//       <div>
//         <h1 className='text-2xl font-extrabold flex justify-center items-center'>Best Selling Products</h1>

//       </div>



//     </section>
//   )
// }

// export default Shop