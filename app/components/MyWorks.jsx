import { assets, workData } from '@/assets/assets'
import React, { useState } from 'react'
import Image from 'next/image'

const maxVisible = 4

const MyWorks = () => {
  const [showAll, setShowAll] = useState(false)
  const visibleWorks = showAll
    ? workData
    : workData.length > maxVisible
    ? workData.slice(0, maxVisible)
    : workData

  return (
    <div id="work" className="w-full px-6 sm:px-12 lg:px-[12%] py-10 scroll-mt-20">
      <h4 className="text-center mb-2 text-base sm:text-lg font-sans text-gray-500">
        My portfolio
      </h4>
      <h2 className="text-center text-3xl sm:text-5xl font-mono font-bold text-gray-800">
        My latest Works
      </h2>
      <p className="max-w-2xl mx-auto text-center mt-5 mb-20 font-sans text-gray-600 text-base sm:text-lg">
       I have built a variety of modern web applications, including a real-time chat interface, a full-stack
        eCommerce platform, an AI-powered chat UI, and a personal finance management dashboard. Each project
         focuses on clean design, responsive layouts, smooth user experience, and efficient functionality.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 my-12">
        {visibleWorks.map(({ title, description, bgImage ,link }, index) => (
          <div
            key={index}
            className="group bg-white border border-gray-200 rounded-2xl shadow-sm transition-shadow hover:shadow-lg flex flex-col h-80 overflow-hidden"
          >
            <div className="relative h-[65%] w-full">
              <Image
                alt={title}
                src={bgImage}
                fill
                className="object-cover rounded-t-2xl transition-transform group-hover:scale-105"
                style={{ objectPosition: 'center' }}
                priority={index < 2}
              />
            
            </div>
            <div className="flex flex-col justify-between h-[35%] p-4">
              <h2 className="text-base sm:text-lg font-semibold text-gray-800 mb-1">
                {title}
              </h2>
              <p className="text-xs sm:text-sm text-gray-600">{description}</p>
              
            </div>
            <a href={link}
            target="_blank" 
            rel="noopener noreferrer"

            >
           <div className=" mt-5 p-4 border-t border-gray-200 flex items-center justify-end">
        <div className="flex items-center gap-2 cursor-pointer group/icon">
            <span className="text-sm text-gray-600 group-hover/icon:text-blue-600 transition">View</span>
            <Image
            src={assets.send_icon}
            alt="send icon"
            className="w-4 h-4 transition-transform group-hover/icon:translate-x-1 group-hover/icon:scale-110"
            />
        </div>
        </div>
        </a>
                </div>
                ))}
            </div>

      {workData.length > maxVisible && !showAll && (
        <div className="flex justify-center mt-4">
          <button
            onClick={() => setShowAll(true)}
            className="px-5 py-2 flex items-center gap-2 bg-blue-50 text-blue-700 rounded-lg shadow hover:bg-blue-100 transition-colors font-medium text-sm"
          >
            See more
            <Image src={assets.send_icon} alt="arrow" className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  )
}

export default MyWorks
