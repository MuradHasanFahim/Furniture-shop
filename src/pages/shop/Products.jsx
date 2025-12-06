import React from 'react'
import { product } from '../../utils/product'
import ProductCard from './productCard'
import btnIcon from "../../assets/button-icon.png"
import Button from '../../components/Button'

const products = ({ headline }) => {

  const categories = ["chair", "Beds", "Sofa", "Lamp"]
  const [selectedCategory, setSelectedCategory] = React.useState("chair")
  const [visibleProduct, setVisibleProduct] = React.useState(4);



  const filterProduct = product.filter(
    (product) => product.category.toLowerCase() === selectedCategory.toLowerCase()
  );

  function loadMoreProduct() {
    console.log("load more products");
    setVisibleProduct((prev) => prev + 4);
  }

  console.log("Selected Category:", selectedCategory);
  console.log("Filtered Products:", filterProduct);

  return (
    <div >
      <div >

        <h2 className='font-bold text-3xl text-center my-8'>{headline}</h2>


        <div className='flex justify-center  sm:rounded-full md:p-2.5 py-5 mb-16'>
          <div className=' flex flex-col sm:flex-row items-center md:justify-between justify-center gap-4'>
            {
              categories.map((category, index) => (
                <button onClick={() => setSelectedCategory(category)} key={index} className={`py-1.5 sm:px-5 px-8 rounded-full hover:bg-amber-500 hover:text-white trnasition-colors `}>{category}</button>
              ))
            }
          </div>
        </div>


        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6'>
          {
            filterProduct.slice(0, visibleProduct).map((product, index) => (
              <ProductCard key={index} product={product} />
              // <div>{product.name}</div>

            ))
          }
        </div>

        {visibleProduct < filterProduct.length && (
          <div className="flex justify-center items-center mt-8">
            <button
              onClick={loadMoreProduct}
              className="text-primary font-bold flex items-center px-4 py-2 rounded-full gap-1 "
            >
              View More
              <img src={btnIcon} alt="" />
            </button>
          </div>
        )}


      </div>

    </div>

  )
}

export default products





