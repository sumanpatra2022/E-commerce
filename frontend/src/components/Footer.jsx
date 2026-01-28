import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div>
        <div className='flex flex-col  sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
            <div>
                <img src={assets.logo} className='mb-5 w-32' alt=""/>
                <p className='w-full md:w-2/3 text-grey-600'>Discover the essence of luxury in every piece.</p>
            </div>
            <div>
                <p className='text font-medium mb-5 '>Company</p>
                <ul className='flex flex-col gap-1 text-gray-600' >
                    <li>Home</li>
                    <li>About us</li>
                    <li>Delivery</li>
                    <li>Privacy Policy</li>
                </ul>
            </div>
            <div>
                <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
                <ul className='flex flex-col gap-1 text-gray-600'>
                  <li>+91-1000-2000-32</li>
                  <li>suport@123</li>
                </ul>
            </div>

        </div>
        <div>
            <hr/>
            <p className='py-5 text-sm text-center'> Copyright 2025@ forever.com -ALL Right Reserved.</p>
        </div>
      
    </div>
  )
}

export default Footer
