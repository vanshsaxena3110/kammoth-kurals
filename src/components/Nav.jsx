import React from 'react'


const Footer= () => {
  return (
     <section className='nav w-full min-h-[50vh] bg-[#FBF2E1] relative px-6 sm:px-10 lg:px-16 py-10 sm:py-14'>
   <div className="nav flex flex-wrap justify-center  sm:justify-between items-start gap-4 sm:gap-4 text-2xl sm:text-4xl lg:text-6xl text-center sm:text-left">
   <span>HOME</span>
   <span>WORK</span>
   <span>ABOUT</span>
   <span>SERVICES</span>
   <span>CONTACTS</span>
   </div>
   <div className="absolute bottom-20 sm:bottom-12 left-10 lg:left-16 text-sm sm:text-xl lg:text-3xl leading-tight">
    <p>vansh@Murals.com</p>
    <p>2026 Crestvod Blvd</p>
    <p>Agra,India</p>
   </div>
   <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-lg sm:text-2xl lg:text-6xl">
   <p>Instagram</p></div>
   <div className="absolute bottom-6 sm:bottom-12 right-6  sm:right-10 lg:right-16 text-xs sm:text-xl lg:text-2xl text-right">
   <p>Website by Huy</p>
   <p>&copy: 2026 - All Rights Reserved</p></div>
  
   </section>
  )
}

export default Footer
