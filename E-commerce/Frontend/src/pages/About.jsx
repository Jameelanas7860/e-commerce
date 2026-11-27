import React from 'react'
import { assets } from '../assets/assets'
import Newsletter from '../components/Newsletter/Newsletter'
import Title from '../components/Title/Title'

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={"About"} text2={"Us"} />
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-112.5' src={assets.about_img} alt="" />
        <div className='flex flex-col gap-6 justify-center md:w-2/4 text-gray-600'> 
         <p >Our mission is simple — to provide great products at great prices while offering excellent customer service. We believe in building trust with our customers and creating a brand you can rely on.</p>
         <p >Customer satisfaction is our top priority. We aim to build long-term relationships by offering excellent service, fast support, and products you can trust.</p>
         <b className='text-gray-800'>Our Mission</b>
         <p>Our mission is to provide high-quality products at affordable prices while ensuring a seamless and enjoyable shopping experience for every customer. We are committed to delivering value, maintaining trust, and continuously improving our services to meet the evolving needs of our customers.</p>
      </div>
      </div>
      <div className='text-xl py-4'>
       <Title text1={"WHY"} text2={"CHOOSE US"} />
      </div>
      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='flex flex-col gap-5 border px-10 md:x-16 py-8 sm:py-20'> 
      <b>Quality Assurance</b>
      <p className='text-gray-600'>We take pride in our quality assurance process, ensuring that every product we sell meets our stringent standards of excellence.</p>
      </div> 
      <div className='flex flex-col gap-5 border px-10 md:x-16 py-8 sm:py-20'> 
      <b>Convenience</b>
      <p className='text-gray-600'>We understand the importance of convenience for our customers. That's why we offer a user-friendly website, easy checkout, and a wide range of products to choose from.</p>
      </div>
      <div className='flex flex-col gap-5 border px-10 md:x-16 py-8 sm:py-20'> 
      <b>Exceptional Customer Service</b>
      <p className='text-gray-600'>We believe in providing exceptional customer service. Our dedicated team is always ready to assist you with any questions or concerns you may have.</p>
      </div>
     </div>
     <Newsletter/>
    </div>
  )
}

export default About
