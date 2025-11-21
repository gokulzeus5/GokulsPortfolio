import React from 'react'
import Image from 'next/image'
import gokul from '../../assets/WhatsApp Image 2025-05-10 at 12.48.06_1442a24c.jpg'
import { infoList ,toolsData } from '@/assets/assets'
const AboutMe = () => {
  return (
    <div  id='about' className='w-full px-[12%] py-10 scroll-mt-20'>
      <h4 className='text-center mb-2 text-lg font-sans'>Introduction</h4>
      <h2 className='text-center text-5xl font-mono'>About me</h2>

      <div className='flex w-full flex-col lg:flex-row items-center gap-20 my-20'>
        <div className='w-64 sm:w-80 rounded-3xl max-w-none ' >
            <Image src={gokul} alt='user' className=' w-full rounded-3xl '/>
        </div>
        <div className='flex-1 '>
            <p className='mb-10 max-w-2xl font-sans'>
        
                I’m a full-stack developer who loves turning ideas into clean, fast, and functional 
                web applications. I work across both frontend and backend, using tools like React,
                 Node.js, and MongoDB to build smooth user experiences.
                I enjoy solving problems, experimenting with new tech, and creating projects that actually make life
                easier. If you have an interesting idea or a challenge that needs a creative touch, I’m always ready 
                to jump in and build something awesome.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl">
            {infoList.map(({ icon, title, description }, index) => (
                <li
                key={index}
                className="border border-gray-300 rounded-2xl p-6 cursor-pointer 
                            bg-white shadow-sm hover:shadow-md 
                            transition-all duration-300 hover:-translate-y-1 
                            flex flex-col items-start gap-3"
                >
                <Image src={icon} alt={title} className="w-7 opacity-90" />

                <h3 className="text-gray-800 text-lg font-semibold tracking-wide">
                    {title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed">
                    {description}
                </p>
                </li>
            ))}
            </ul>

           <h4 className="my-6 text-gray-700 font-sans text-lg font-semibold">
            Tools I use
            </h4>

                <ul className="flex items-center gap-3 sm:gap-5">
                {toolsData.map((t, i) => (
                    <li
                    key={i}
                    className="flex items-center justify-center 
                                w-12 sm:w-14 aspect-square 
                                border border-gray-300 rounded-xl 
                                bg-white shadow-sm 
                                hover:shadow-md hover:-translate-y-1 
                                transition-all duration-300 
                                cursor-pointer"
                    >
                    <Image src={t} alt="tool" className="w-6 sm:w-8 opacity-90" />
                    </li>
                ))}
                </ul>

        </div>
      </div>
    </div>
  )
}

export default AboutMe
