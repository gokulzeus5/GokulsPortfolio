import React from 'react'
import { assets, serviceData } from '@/assets/assets'
import Image from 'next/image'
const Services = () => {
  return (
    <div id='services' className='w-full px-[12%] py-10 scroll-mt-20'>
       <h4 className='text-center mb-2 text-lg font-sans'>What I Offer</h4>
      <h2 className='text-center text-5xl font-mono'>My Services</h2>

      <p className='max-w-2xl mx-auto text-center mt-5 mb-20 font-sans '>
        builI provide end-to-end web development services, including frontend design,
         full-stack application development, backend API creation, and database management.
          My goal is to build fast, modern, and user-friendly digital experiences.
      </p>

     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 my-8">
  {serviceData.map(({ icon, title, description, link }, index) => (
    <div
      key={index}
      className="flex flex-col items-center justify-center 
                border border-gray-300 rounded-xl 
                bg-white shadow-sm 
                hover:shadow-md hover:-translate-y-1 
                transition-all duration-300 
                px-6 py-8"
    >
      <div className="flex items-center justify-center w-14 aspect-square mb-6">
        <Image src={icon} alt="" className="w-8 opacity-90" />
      </div>
      <h1 className="text-lg font-medium text-gray-700 my-4 text-center">{title}</h1>
      <p className="text-sm text-gray-600 text-center leading-5">{description}</p>
      <a 
        href={link}
        target="_blank" 
        rel="noopener noreferrer"
        className="mt-6 flex items-center gap-2 text-gray-400 hover:text-gray-800 transition-colors text-sm"
      >
        Read more 
        <Image alt="" src={assets.right_arrow} className="w-3 mt-1.5" />
      </a>
    </div>
  ))}
</div>


    </div>
  )
}

export default Services
