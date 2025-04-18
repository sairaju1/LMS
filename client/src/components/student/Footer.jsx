import React from 'react'
import { assets } from '../../assets/assets'
const Footer = () => {
  return (
    <footer className='bg-gray-900 md:px-36 text-left w-full mt-10'>
       <div className='flex flex-col md:flex-row items-start px-8 md:px-0 justify-center gap-10 md:gap-32 py-10 border-b border-white/30 '>
           <div className='flex flex-col md:items-start items-center w-full'>
            <img src={assets.logo_dark} alt="logo" />
            <p className='mt-6 text-center md:text-left text-xm text-white/80'>Lorem ipsum is simply dummy text of the pritning and typesetting industry Lorem ipsum has been the industry standard dummy text..</p>
           </div>
           <div className='flex flex-col md:items-start items-center w-full'>
                <h1 className='font-semibold text-white mb-5'>Company</h1>
                <ul className='flex md:flex-col w-full justify-between text-sm text-white/80 md:space-y-2'>
                     <li><a href="#">Home</a></li>
                     <li><a href="#">About us</a></li>
                     <li><a href="#">Contact us</a></li>
                     <li><a href="#">Privacy policy</a></li>
                </ul>
           </div>
           <div className='hidden md:flex flex-col items-start w-full'>
               <h2 className='font-semibold text-white mb-5'>Subscribe to our newsletter</h2>
               <p className='text-sm text-white/80'>the latest news,articles aand resources sent to your inbox weekly</p>
               <div className='flex items-center gap-2 pt-4'>
                     <input type="email" placeholder='Enter your email' className='bg-gray-800 text-white/80 px-4 py-2 rounded-md mt-4 outline-none border border-gray-500/30'/>
                     <button className='bg-blue-600 text-white px-5 py-2 rounded-md mt-4'>Subscribe</button>
               </div>
           </div>
       </div>
       <p className='py-4 text-center text-x5 md:text-sm text-white/60'>copyright 2025 © GreatStack.All Right Reserved</p>
    </footer>
  )
}

export default Footer
