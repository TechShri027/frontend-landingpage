import React from 'react'

const Hero = () => {
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 md:m-24 md:gap-12'>
        <div className='w-full'>
          <img src="src/assets/image-product-1.jpg" alt="" className='w-full object-cover aspect-square md:rounded-xl hover:scale-95 transition-all duration-500'/>
          <div className='hidden md:grid grid-cols-4 mt-7 gap-3'>
            <img src="src/assets/image-product-2-thumbnail.jpg" alt="" className='object-cover md:rounded-xl aspect-square hover:border-2 border-amber-600 transition-all duration-150'/>
            <img src="src/assets/image-product-3-thumbnail.jpg" alt="" className='object-cover md:rounded-xl hover:border-2 border-amber-600 transition-all duration-150' />
            <img src="src/assets/image-product-4-thumbnail.jpg" alt="" className='object-cover md:rounded-xl hover:border-2 border-amber-600 transition-all duration-150'/>
            <img src="src/assets/image-product-1-thumbnail.jpg" alt="" className='object-cover md:rounded-xl hover:border-2 border-amber-600 transition-all duration-150'/>
          </div>
          </div>
        <div className='flex flex-col gap-4 p-6 content-center'>
          <p className='text-gray-500 text-xl font-bold mt-5'>SNEAKER COMPANY</p>
        <h1 className='font-bold text-[clamp(1.875rem,1.396rem+1.7822vw,3rem)] mt-2'>Fall Limited Edition Sneakers</h1>
        <p className='mt-3 text-gray-500 text-[clamp(0.75rem, -0.2079rem + 3.5644vw, 3rem)] line-clamp-3'> We'll be putting your JS skills to the test with a lightbox product gallery and cart functionality
          Each layer of our platform is optimized to let you customize it to your needs.!</p>
         <div className='mt-5 flex justify-between p-2'><h2 className='font-bold text-2xl'>$125.00 <span className='bg-black px-2 rounded-sm text-white text-xl'>50%</span></h2><p><del className='text-gray-400 text-xl font-bold'>$250.00</del></p></div>  
       <div className='mt-4'><button className='flex justify-around w-full p-3 bg-gray-100 rounded-xl hover:bg-gray-300 transition-all duration-300 hover:scale-95'><span className='text-orange-400 font-bold text-3xl'>-</span><span className='font-bold mt-2'>0</span><span className='text-orange-400 font-bold text-3xl'>+</span></button></div>
        <div className='mt-4'><button className='flex justify-around w-full p-3 font-semibold rounded-xl bg-orange-400  hover:bg-amber-500 transition-all duration-300 hover:scale-95'>Add to cart</button></div>
        </div>
    </div>
  )
}

export default Hero