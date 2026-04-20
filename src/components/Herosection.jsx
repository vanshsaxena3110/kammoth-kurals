import React from 'react'

function Herosection() {
    return (
        <div data-scroll className='py-20 min-h-screen w-full bg-[#FFD900] flex flex-col lg:flex-row'>
            <div className=' py-2 px-6 sm:px-10 w-full lg:w-3/4'>
                <div className="head">
                    <h1 className='uppercase text-[12w] sm:[10vw] lg:text-[8.5rem]'>
                        Murals that Makes
                    </h1>
                    <h1 className='uppercase leading-6 text-[12w] sm:[-10vw] lg:text-[8.5rem]'>
                        Your Business
                    </h1>
                    <h1 className='uppercase text-[12w] sm:10vw lg:text-[8.5rem]'>
                        Impossible to ignore
                    </h1>
                </div>
                <div className='para text-base sm:text-lg lg:text-3xl mt-8 lg:mt-14'>
                    <p>
                        We paint bold,hand crafted ealls for real <br />
                        estate developers,and design-driven <br />
                        brands that stop traaffic,spark conversations,<br />
                        and turn every space into a landmark builted by VANSH            </p>
                </div>
                <div className="nav3 flex flex-wrap mt-8 lg:mt gap-4">
                    <div className="nav3 inline-flex items-center gap-3 bg-black border border-black text-white uppercase rounded-[5px] px-5 py-3">
                        <div className="h-5 w-7 bg-amber-600 flex items-center justify-center overflow:hidden rounded">
                            <img src="https://cdn.prod.website-files.com/6870db6428fa0046e4e9dc88/688995b78786bb6f8df3b6ef_1753282172963.avif
                      "   alt="" className='w-full h-full object-cover' />
                    </div>
                    <p className="text-xs whitespace-nowrap transition-all duration-300 hover:-rotate-60 hover:bg-black">Book a discovery call</p>
                    </div>
                    <h4 className='font-light px-4 py-3 uppercase rounded-[5px] border border-black text-sm sm:text'>see our work</h4>
                </div>
            </div>
            <div className="relative pr-7 w-full lg:w-[25vw] mt-12 lg:mt-0 flex justify-center">
            <div className="absolute lg:top-86 w-[70vw] sm:w-[50vw] lg:w-full h-[40vw] sm:h-[30vw] lg:h-[15vw] bg-red-700 overflow-hidden rounded-lg">
                <video src="public/use/e22379bd.mp4" className='w-full h-full object-cover' autoPlay muted loop playsInline></video>
            </div>
        
            </div>

        </div>
    )
}

export default Herosection
