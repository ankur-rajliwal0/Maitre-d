import React from 'react'
import avoutpic from "../Assets/Png/Group 39634.png"

function AboutUs() {
    return (
        <>
            <section>
                <div className="container">
                    <div className="flex flex-row flex-wrap mx-[-12px] items-center  ">
                        <div className='w-6/12 px-3 max-md:w-full'><img src={avoutpic} alt="" /></div>
                        <div className='w-6/12 px-3 max-md:w-full'>
                            <div className="flex gap-1">
                                <span className='text_bg_a font-Work_sans text-4 '>About Us</span>
                                <span className='block h-[1px] w-[44px] bg-orange-500 mt-4'></span>
                            </div>
                            <h2 className='font-bold font-Work_sans text-[40px] mt-[14px]'>What is <span className='text-[#F56814]'>Maître D?</span></h2>
                             <p className='font-Work_sans text-4 leading-[168%] max-w-[453px]'>Maître D is a full service solution, designed specifically for salons and barbershops. Our approach is modular, which means you only pay for the functionality that you need. Each module is completely integrated into the solution, so your entire business always remains syncronized. Maître D allows you to see everything within your business, from one location. </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default AboutUs
