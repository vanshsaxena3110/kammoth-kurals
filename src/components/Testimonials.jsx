import React from 'react'

const Testimonials=()=> {
  return (
    <div className="w-full bg-[#FFf6E5] py-16 relative overflow-hidden">
        <div className="flex items-center justify-center">
            <h4 className="uppercase nav2">Hear from our clients</h4>
        </div>
        <div className="relative w-full">
            <span className='absolute left-6 top-10 text-[12vw] text-yellow-400 loading-none'></span>
            <h1 className="px-16 nav text-[26vw] leading-none uppercase text-black">Testimonials</h1>
             <span className='absolute left-6 top-10 text-[12vw] text-yellow-400 loading-none'>"</span>
        </div>
        <p className='nav3 text-3xl text-center mt-4'>
            From natinal campaigns to neighbourhood landmarks,hear <br /> how oor clients use hand-painted murals to boost visiblity, <br />build trust and make a bold first impression that lasts
        </p>
        
        
    </div>
  )
}

export default Testimonials
