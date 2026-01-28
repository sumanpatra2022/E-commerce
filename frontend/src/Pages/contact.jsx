import React from 'react'
import Tittle from '../components/Tittle'
import { assets } from '../assets/assets'
import NewslatterBox from '../components/NewslatterBox'

const contact = () => {
  return (
    <div>
      <div className="text-center text-2xl pt-10 border-t">
        <Tittle text1={"CONTACT"} text2={"US"}/>
      </div>
      <div className="my-10 flex flex-col justify-center md:flex-row gap-10 mb-28">
        <img className='w-full md:max-w-[480px]' src={assets.contact_img} alt=""/>
        <div className="flex flex-col justify-center items-start gap-6">
          <p className='font-semibold text-xl text-gray-600'>Our Store</p>
          <p className='text-gray-500'>700001, Apartment <br/>Newtown,Kolkata </p>
          <p className='text-gray-500'>PH: +91 6594258632 <br/> Email: ecommercesupport@gmail.com</p>
          <p className='font-semibold text-xl text-gray-600'>Careers at Forever</p>
          <p className='text-gray-500'>Learn more about our teams and job opening</p>
          <button className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500'>Explore Jobs</button>
        </div>
      </div>
      <NewslatterBox/>
      
    </div>
  )
}

export default contact
