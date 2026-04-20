import React from 'react'

const Foot = () => {
  return (
    <section className="nav w-full h-[130vh] bg-[#FBF2e1] relative overflow-hidden  flex items-center justify-center ">
        <div className="absolute inset-0 flex flex-col justify-center text-center leading-[0.84]">
            <h1 className='text-[39vw] mr-2 ml-2 font-extrabold text-[#14000f] tacking-tight'>
                Kammoth 
            </h1>
              <h1 className='text-[47vw] mr-2 ml-2 font-extrabold text-[#14000f] tacking-tight'>
                Kurals
            </h1>
        </div>
        <div className="realtive z-10 text-yellow-400 font-handwritten text-5xl md:text-9xl uppercase rotate-[-40deg] text-center leading-tight ">
            <p>Never Go</p>
            <p>Extinct</p>
        </div>
    </section>
  )
}

export default Foot
