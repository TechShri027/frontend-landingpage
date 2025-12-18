import React from 'react'
import { FaShoppingCart } from "react-icons/fa";
import avatar from './assets/image-avatar.png'
import { GiHamburgerMenu } from "react-icons/gi";
const Navbar = () => {
  return (
    <div className='w-full h-20 md:h-24 flex px-10 justify-between border border-gray-200'>
        <div className='flex gap-10'>
          <div className='block md:hidden py-8 text-2xl'><GiHamburgerMenu /></div>
  
         <h1 className='text-[30px] font-extrabold md:px-6 py-5 flex ml-4 align-middle text-gray-950'>sneakers</h1>
         <nav className='hidden md:block'>
            <ul className='flex justify-around text-center  gap-6 my-2 text-[15px] cursor-pointer md:py-7 text-gray-600'>
                <li>Collections</li>
                <li>Men</li>
                <li>Women</li>
                <li>About</li>
                <li>Contact</li>
            </ul>
        </nav>
       
        </div>

        <div className='flex gap-8 md:py-7  items-center'>
           <span className='text-2xl'> <FaShoppingCart /></span>
           <span><img src={avatar} alt="" width={"40px"}/></span>
        </div>
       

    </div>
  )
}

export default Navbar