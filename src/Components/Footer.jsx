import React from 'react'
import Logo from "../Assets/Png/logo 1.png"

function Footer() {
    return (
        <section className='footer_bg'>
            <div className="container">
                <div className="flex justify-center pt-[82px]"><img src={Logo} alt="" className='w-[207px]' /></div>
                <div className="flex justify-center text-center"><p className='text-white font-Work_sans text-[14px] max-w-[375px]'>Proudly Australian developed software. Focused on increasing efficiency and growing business within the beauty industry.</p>
                </div>
                <div className="flex gap-[51px] justify-center mt-[34px]">
                    <div className='text-white font-semibold font-Work_sans cursor-pointer hover:text-[#585858] duration-100 ease-linear'>Navigation</div>
                    <div className='text-white font-semibold font-Work_sans cursor-pointer hover:text-[#585858] duration-100 ease-linear'>Company</div>
                    <div className='text-white font-semibold font-Work_sans cursor-pointer hover:text-[#585858] duration-100 ease-linear'>Contact</div>
                </div>
                <div className='bg-[#585858] h-[1px] mt-[33px]'></div>
                <div className="flex justify-center py-[15px] "><p className='text-[#585858]'>Copyright 2020 All rights reserved, Greenfox Development Pty Ltd©</p></div>
            </div>
        </section>
    )
}

export default Footer
