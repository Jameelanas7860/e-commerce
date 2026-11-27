import React from 'react'
import { assets } from '../assets/assets'
import Newsletter from '../components/Newsletter/Newsletter'
import Title from '../components/Title/Title'

const Contact = () => {
  return (
    <div>
      <div className='text-center text-2xl pt-10 border-t'>
     <Title text1={"CONTACT"} text2={"US"} /> 
      </div>
      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28'>
        <img className='w-full md:max-w-120' src={assets.contact_img} alt="" />
        <div className='flex flex-col gap-6 justify-center items-start'> 
         <p className='font-semibold text-xl text-gray-600'>Our Store</p>
         <p className='text-gray-500'>54709 Willms Station <br /> Suite 713 New York, NY 10010 </p>
         <p className='text-gray-500'>Tel: +1 (555) 123-4567 <br />Email: admin@forever.com</p>
         <p className='font-semibold text-xl text-gray-600'>Careers at Forever</p>
         <p className='text-gray-500'>We're always looking for talented individuals to join our team. If you're passionate about fashion and want to make a difference, we'd love to hear from you.</p>
           <button className='border border-black px-8 text-sm hover:bg-black hover:text-white transition-all duration-500 cursor-pointer'>Explore Jobs</button>
        </div>
      </div>
      <Newsletter />
    </div>
  )
}

export default Contact
