import React from 'react'
import starIcon from "../Assets/Png/Group 29.png"
import { Cart1 } from '../common/icon'
import { Cart2 } from '../common/icon'
import { Cart3 } from '../common/icon'


function Features() {
    return (
        <section>
            <div className="container relative">
                <div className="flex gap-1 justify-center pt-[200px] max-md:pt-[100px]">
                    <span className='text_bg_a font-Work_sans text-4 font-semibold '>Features</span>
                    <span className='block h-[1px] w-[44px] bg-orange-500 mt-4'></span>
                </div>
                <div className="flex justify-center">   <h2 className='font-bold font-Work_sans text-[40px] mt-[14px]  '>Why Choose <span className='text-[#F56814]'>Maître D?</span></h2></div>
                <img src={starIcon} alt="starIcon" className='absolute right-[300px] top-[360px]' />

                <div className="max-w-[970px] mx-auto pb-[43px]">
                    <div className="flex flex-row flex-wrap px-[-12px] items-center pt-[78px] ">
                    
                    <div className="w-4/12 px-3 max-md:w-6/12 max-sm:w-full">
                        <div className="box px-[18px] py-[40px] shadow-2xl  hover:translate-y-[-43px]  duration-300 ease-linear  group hover:bg-[#F56814] rounded-lg">
                            <div className="w-[87px] h-[87px] bg-custom-gradient    group-hover:bg-hover-custom-gradient duration-300 ease-linear  shadow-2xl rounded-full flex items-center justify-center mx-auto">

                <Cart1/>

                            </div>
                            <div className="flex justify-center mt-[30px] flex-col gap-[10px] items-center">
                                <h4 className='font-Work_sans text-[24px] font-bold group-hover:text-white'>Easy for Clients</h4>
                                <p className='font-Work_sans text-4 max-w-[257px] group-hover:text-white'>Allow Clients to sign up for services quickly and effortlessly</p>
                            </div>
                        </div>
                    </div>
                 <div className="w-4/12 px-3 max-md:w-6/12  max-md:mt-4 max-sm:w-full ">
                        <div className="box px-[18px] py-[40px] shadow-2xl  hover:translate-y-[-43px]  duration-300 ease-linear  group hover:bg-[#F56814] rounded-lg">
                            <div className="w-[87px] h-[87px] bg-custom-gradient    group-hover:bg-hover-custom-gradient duration-300 ease-linear  shadow-2xl rounded-full flex items-center justify-center mx-auto">

                <Cart2/>

                            </div>
                            <div className="flex justify-center mt-[30px] flex-col gap-[10px] items-center">
                                <h4 className='font-Work_sans text-[24px] font-bold group-hover:text-white '>Easy for Clients</h4>
                                <p className='font-Work_sans text-4 max-w-[257px] group-hover:text-white'>Allow Clients to sign up for services quickly and effortlessly</p>
                            </div>
                        </div>
                    </div>
                    <div className="w-4/12 px-3 max-md:w-6/12 max-md:mt-4 max-sm:w-full">
                        <div className="box px-[18px] py-[40px] shadow-2xl  hover:translate-y-[-43px]  duration-300 ease-linear  group hover:bg-[#F56814] rounded-lg">
                            <div className="w-[87px] h-[87px] bg-custom-gradient    group-hover:bg-hover-custom-gradient duration-300 ease-linear  shadow-2xl rounded-full flex items-center justify-center mx-auto">

                <Cart3/>

                            </div>
                            <div className="flex justify-center mt-[30px] flex-col gap-[10px] items-center">
                                <h4 className='font-Work_sans text-[24px] font-bold group-hover:text-white '>Easy for Clients</h4>
                                <p className='font-Work_sans text-4 max-w-[257px] group-hover:text-white'>Allow Clients to sign up for services quickly and effortlessly</p>
                            </div>
                        </div>
                    </div>
                </div>
                </div>

              <div className="flex justify-center"><button className='font-Work_sans font-bold text-[20px] orangee text-white px-[37px] py-3 rounded-[50px] hover:text-black border-[1px] border-orange-500 duration-300 ease-linear 2xl:mb-[227px] max-md:px-[25px]  max-md:py-2 '>Sign Up Today</button></div>
            </div>
        </section>
    )
}

export default Features
