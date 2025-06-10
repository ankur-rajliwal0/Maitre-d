import React from 'react'
import arrowicon from "../Assets/Png/Vector.png"

function Hero() {
    return (
        <>
            <section>
                
                 <h1 className='text-[61px] max-w-[729px] font-extrabold tracking-[-1.27px] mx-auto pt-[128px] text-center max-lg:text-[30px] max-lg:pt-[70px]'>Maitre D - Store Management for Barbers</h1>
                 <img src={arrowicon} alt="arrow" className='absolute left-[340px] top-[350px] max-lg:hidden' />
                <div className="flex justify-center mt-[59px]  max-lg:mt-[30px]"><button className='text-white font-bold btn_bg py-[13px] px-[38px] rounded-3xl items-center hover:text-black hover:bg-white hover:border-[1px] duration-500 ease-linear hover:border-black hover:border-solid  max-lg:py-[9]  max-lg:px-[20] '>Submit</button></div>
            </section>
        </>
    )
}

export default Hero
