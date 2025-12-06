import React from 'react'
import { getImgUrl } from '../../utils/getImageURL'
import Rating from '../../components/Rating'
import { FaPlus } from "react-icons/fa6";


const ProductCard = ({ product }) => {
    return (
        <div>

            <div className='p-6 bg-gray-50 shadow-sm'>
                <img src={getImgUrl(`${product.imageUrl}`)} alt="" />
            </div>

            <div className='p-6 bg-white shadow-sm'>
                <h3 className='text-base mb-1'>{product.category}</h3>
                <h2 className='text-2xl font-semibold mb-2'>{product.name}</h2>
                <Rating rating={product.rating} />

                <div className='flex justify-between items-center mt-5'>
                    <p className='font-bold text-lg '><sup>$</sup><span>{product.price}</span></p>
                    <button className=' text-white font-bold text-xl bg-black rounded-full p-2 hover:bg-black/65'><FaPlus /></button>
                </div>
            </div>

        </div>
    )
}

export default ProductCard