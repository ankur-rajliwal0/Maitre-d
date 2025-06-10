import React from 'react'
import cartonImg from "../Assets/Png/Group 39631.png"

function ContactUs() {
    return (
        <section>
            <div className="container">
                <div className="flex flex-wrap flex-row mx-[-12px] items-center mb-[147px]">
                    <div className="w-6/12 px-3 lg:pt-[273px] max-lg:w-full">
                        <div className="flex gap-3 ">
                            <span className='text_bg_a font-Work_sans text-4 font-semibold '>Contact US</span>
                            <span className='block h-[1px] w-[44px] bg-orange-500 mt-4'></span>
                        </div>
                        <h4 className='text-[40px] font-bold font-Work_sans mb-[75px] '>Get in touch!</h4>
                        <div className="flex gap-[31px] max-sm:flex-col">
                            <div className="flex flex-col gap-2  w-[269px] max-sm:w-full">
                                <input type="text" placeholder='Full name' className='placeholder:font-Work_sans placeholder:text-4 focus:outline-none focus:ring-0 focus:border-transparent' />
                                <span className='bg-black block h-[1px]'></span>
                            </div>
                             <div className="flex flex-col gap-2 w-[225px] max-sm:w-full">
                                <input type="text" placeholder='Email Address' className='placeholder:font-Work_sans placeholder:text-4 focus:outline-none focus:ring-0 focus:border-transparent' />
                                <span className='bg-black block  h-[1px]'></span>
                            </div>
                        </div>
                         <div className="flex flex-col gap-2  w-[525px] max-sm:w-full mt-[29px]">
                                <input type="text" placeholder='Company Name' className='placeholder:font-Work_sans placeholder:text-4 focus:outline-none focus:ring-0 focus:border-transparent'  />
                                <span className='bg-black block h-[1px]'></span>
                            </div>
                            <div className="flex flex-col gap-[52px] max-sm:w-full w-[525px] mt-[29px]">
                                <input type="text" placeholder='Message' className='placeholder:font-Work_sans placeholder:text-4 focus:outline-none focus:ring-0 focus:border-transparent' />
                                <span className='bg-black block h-[1px]'></span>
                            </div>
                            <button className='font-Work_sans font-bold text-[20px] orangee text-white px-[37px] py-[12px] mt-[60px] rounded-[50px] hover:text-black border-[1px] border-orange-500 duration-300 ease-linear 2xl:mb-[227px] max-md:px-[25px]  max-md:py-2 '>Submit</button>
                    </div>
                    <div className="w-6/12 px-3 max-lg:w-full">
                    <img src={cartonImg} alt="" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ContactUs
