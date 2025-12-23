import React from 'react'
import { IoIosArrowForward } from "react-icons/io";

function Subscription() {
  return (
    <div className='h-auto flex flex-col items-center gap-5 py-10 px-5 text-center'>

      {/* Text */}
      <div className='text-lg md:text-xl font-medium max-w-2xl'>
        Ready to watch? Enter your email to create or restart your membership.
      </div>

      {/* Input with Button */}
      <div className='flex flex-col sm:flex-row items-center gap-3 w-full justify-center'>

        {/* INPUT */}
        <input
          className='border border-gray-500 p-3 w-full sm:w-[360px] rounded bg-black/30 text-white 
          focus:outline-none focus:border-red-400 transition'
          type="text"
          placeholder='Email address'
        />

        {/* BUTTON */}
        <button className='flex items-center gap-2 bg-red-600 text-white text-xl font-semibold px-6 py-3 rounded 
        hover:bg-red-700 transition-all duration-200 active:scale-95 shadow-lg'>
          Get Started
          <IoIosArrowForward className='text-2xl' />
        </button>

      </div>

    </div>
  )
}

export default Subscription
