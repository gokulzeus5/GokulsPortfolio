import React from 'react'
import Image from 'next/image'
import { assets } from '@/assets/assets'
import gokul from '../../assets/WhatsApp Image 2025-05-10 at 12.48.06_1442a24c.jpg'
const Header = () => {
  return (
    <div className='w-11/12 max-w-3xl text-center mx-auto h-screen
    flex flex-col items-center justify-center gap-4'>
      <div  >
        <Image  src={gokul} alt='' className='w-32 h-32 rounded-full object-cover'/>
        </div>
        <h3 className='flex items-end gap-2 text-xl md:text-2xl mb-3 font-sans font-medium'>
       Hi I'm Gokulkrishna R
        <Image src={assets.hand_icon} alt='' className='w-6' />
        </h3>
        <h1 className='text-3xl sm:text-6xl lg:text-[66px] font-sans'>Fullstack developer </h1>
        <p className='max-w-2xl mx-auto font-sans'>
            Code. Create. Build better.
        </p>
      <div className='flex flex-col  sm:flex-row items-center gap-4 mt-4'>
        <a href="#contact" className='
        px-10 py-3 border rounded-full border-white bg-black text-white
        flex items-center gap-2
        '>Contact me 
            <Image src={assets.right_arrow_white} className='w-4 ' alt=''/>
            </a>
                <a 
        href="/GOKULKRISHNA_R.docx" 
        download 
        className='px-10 py-3 border rounded-full border-gray-500 flex items-center gap-2'
        >
        My resume
        <Image src={assets.download_icon} className='w-4' alt='' />
        </a>

      </div>
    </div>
  )
}

export default Header
