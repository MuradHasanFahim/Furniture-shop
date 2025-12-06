import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import { Pagination, Navigation } from 'swiper/modules'
import { reviews } from '../../utils/reviews'
import Rating from '../../components/Rating'

const Testimonial = () => {
    return (
        <section className='section-container px-8'>
            <div className='text-center'>
                <h3 className='uppercase text-lg font-bold text-amber-500 mb-4'>testimonials</h3>
                <h2 className='capitalize font-bold text-3xl text-black'>our client reviews</h2>
            </div>

            <div className='relative py-10'>
                <Swiper
                    slidesPerView={1}
                    spaceBetween={10}
                    pagination={{
                        clickable: true,
                        el: '.custom-pagination',
                        bulletClass: 'custom-bullet',
                        bulletActiveClass: 'custom-bullet-active',
                    }}
                    navigation={{
                        nextEl: '.custom-next',
                        prevEl: '.custom-prev',
                    }}
                    breakpoints={{
                        640: {
                            slidesPerView: 1,
                            spaceBetween: 20,
                        },
                        768: {
                            slidesPerView: 2,
                            spaceBetween: 40,
                        },
                        1024: {
                            slidesPerView: 3,
                            spaceBetween: 20,
                        },
                    }}
                    modules={[Pagination, Navigation]}
                    className="mySwiper"
                >
                    {reviews.map((review, index) => (
                        <SwiperSlide key={index} className='bg-no-repeat bg-cover rounded-lg mt-10' style={{ backgroundImage: `url(${review.coverImg})` }}>
                            <div className='md:h-[547px] flex justify-center items-center mb-4'>
                                <div className='mt-16 mb-5 bg-white rounded-xl md:w-4/5 w-full p-4 relative'>
                                    <img src={review.image} alt="" className='size-20 absolute -top-8 left-1/2 -translate-x-1/2 ring-2 ring-amber-500 rounded-full object-cover'/>
                                    <div className='mt-16 text-center'>
                                        <h3 className='tx-lg font-semibold'>{review.name}</h3>
                                        <p className='mb-3'>verified customer</p>
                                        <p className='text-gray-500 mb-4'>{review.review}</p>
                                        <div className='w-full mx-auto mb-3 flex justify-center items-center text-center'>
                                            <Rating rating={review.rating}/>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* Custom Navigation Arrows */}
                <button className="custom-prev absolute left-0 top-1/2 z-10 -translate-y-1/2 bg-white p-3 rounded-full shadow-lg hover:bg-amber-50 transition-all duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>
                <button className="custom-next absolute right-0 top-1/2 z-10 -translate-y-1/2 bg-white p-3 rounded-full shadow-lg hover:bg-amber-50 transition-all duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>

                {/* Custom Pagination */}
                <div className="custom-pagination flex justify-center mt-6 space-x-2" />
            </div>
        </section>
    )
}

export default Testimonial