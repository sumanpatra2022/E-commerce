import React from 'react'
import Tittle from '../components/Tittle'
import { assets } from '../assets/assets'
import NewslatterBox from '../components/NewslatterBox'

const about = () => {
  return (
    <div>
      <div className="text-2xl text-center pt-8 border-t">
        <Tittle text1={"ABOUT"} text2={"US"}/>
      </div>

      <div className="my-10 flex flex-col sm:flex-row gap-16">
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt=""/>
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
        <p>This side is one of the latest E-commerce side you can buy enything with branded and flexible easy to modarate and easy to buy just vist according your choise choose it</p>
        <p>This side build for you .See,check quality with top brand things and  ready to select o gift someone</p>
        <b className='text-gray-800'>Our  Mission</b>
        <p>This side is one of the latest E-commerce side you can buy enything with branded and flexible easy to modarate and easy to buy just vist according your choise choose it</p>
        </div>
      </div>
      <div className="text-xl py-4">
        <Tittle text1={"WHY"} text2={"CHOOSE US"}/>
      </div>
      <div className="flex flex-col md:flex-row text-sm mb-20">
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex-col gap-5">
          <b>Quality Assurance</b>
          <p className='text-gray-600'>This side is one of the latest E-commerce side you can buy enything with branded and flexible easy to modarate and easy to buy just vist according your choise choose it</p>
        </div>

         <div className="border px-10 md:px-16 py-8 sm:py-20 flex-col gap-5">
          <b>Convenience</b>
          <p className='text-gray-600'>This side build for you .See,check quality with top brand things and  ready to select o gift someone</p>
        </div>

         <div className="border px-10 md:px-16 py-8 sm:py-20 flex-col gap-5">
          <b>Exceptional Customer Service</b>
          <p className='text-gray-600'>This side build for you .See,check quality with top brand things and  ready to select o gift someone</p>
        </div>

      </div>
      <NewslatterBox/>
      
    </div>
  )
}

export default about
