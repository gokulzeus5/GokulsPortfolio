import React, { useState } from 'react'
import Image from 'next/image';
import { assets, socialLinks } from '@/assets/assets';

const Contact = () => {
    const [result, setResult] = useState("")

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

   formData.append("access_key","f1e562f9-8ef4-4a77-9a2a-e00087b1acb2");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
  return (
    <div
  id="contact"
  className="w-full px-[12%] py-10 scroll-mt-20 bg-gradient-to-br from-pink-100/30
   via-cyan-100/30 to-green-100/30"
>
       <h4 className='text-center mb-2 text-lg font-sans'>contact</h4>
      <h2 className='text-center text-5xl font-mono'>Connect me</h2>
      <p className='max-w-2xl mx-auto text-center mt-5 mb-20 font-sans '>
        Feel free to reach out to me for any project, collaboration, or inquiry.
         I’m always open to discussing new ideas and opportunities.
      </p>

      <form onSubmit={onSubmit} className='max-w-2xl mx-auto'>
        <div className='grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-6 mt-10 mb-10'>
            <input type="text" placeholder='Enter your name' required name='name'
            className='flex-1 outline-none p-3 border-[0.5px] border-gray-400 rounded-md bg-white'
            />
            <input type="email" placeholder='Enter your email' required name='email'
             className='flex-1 outline-none p-3 border-[0.5px] border-gray-400 rounded-md bg-white'
            />
        </div>
        <textarea rows={6} placeholder='Enter your message' required name='message'
        className='w-full p-4 outline-none  border-[0.5px] border-gray-400 rounded-md bg-white mb-6'
        ></textarea>
        <button type='submit' className='py-3 px-8 w-max flex items-center justify-between gap-2 bg-black/80
        text-white rounded-full mx-auto hover:bg-black duration-500 '>Submit now <Image src={assets.right_arrow_white}
          alt='' className='w-3 mt-1 '/></button>

          <p className='text-center'>{result}</p>
      </form>
     <footer className="mt-16 border-t pt-10 pb-6 text-center">
  <p className="text-gray-700 text-lg font-medium mb-6">
    You can connect with me on social media
  </p>

  <div className="flex items-center justify-center gap-6">
    {socialLinks.map(({ icon, title, link }, index) => (
      <a
        key={index}
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="p-3 bg-white border border-gray-300 rounded-full shadow-sm 
                   hover:shadow-md hover:border-gray-400 transition-all duration-300 
                   flex items-center justify-center group"
      >
        <Image 
          alt={title} 
          src={icon} 
          className="w-5 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-transform"
        />
      </a>
    ))}
  </div>

  <p className="mt-8 text-sm text-gray-500">
    © {new Date().getFullYear()} Gokul – All rights reserved.
  </p>
</footer>

    </div>
  )
}

export default Contact
