import React, { useState } from 'react'

import search_icon from "../Assets/Png/search_icon.png"
import Hero from './Hero'
import { Logo } from '../common/icon'

function Nabar() {
  const [show ,setShow] = useState(false)
  return (
    <>
     
       <section>
         <nav className='relative bg_hero h-[1180px] max-lg:h-screen' >
          <div className="container">
            <div className="flex justify-between py-[20px]  items-center">
              <a href="">

<Logo/>
              </a>
              <div className={`  ${show ? 'navshow' : 'navhidden'}   menulist flex items-center  max-lg:absolute max-lg:bg-[#FFF8F5] max-lg:w-full max-lg:h-screen max-lg:top-0  duration-300 ease-linear max-lg:items-center max-lg:justify-center`}>
                
                  <ul className='flex gap-[46px] items-center max-lg:flex-col  '>
                   <li> <a href="" className='font-Work_sans cursor-pointer hover:text-[#F14F09]'>Home</a></li>
                    <a href="" className='font-Work_sans cursor-pointer hover:text-[#F14F09]'>Modules</a>
                    <a href="" className='font-Work_sans cursor-pointer hover:text-[#F14F09]'>Pricing</a>
                    <a href="" className='font-Work_sans cursor-pointer hover:text-[#F14F09]'>Features</a>
                    <a href="" className='font-Work_sans cursor-pointer hover:text-[#F14F09]'   >Contact Us</a>
                    <img src={search_icon} alt="" className='h-[18px] cursor-pointer' />
                  </ul>

                 
              
                
              </div>
               <div className=" flex items-center gap-1 flex-col lg:hidden z-10 " onClick={() => setShow(!show)}>
                    <span className='h-[2px] w-[20px] bg-black'></span>
                    <span className='h-[3px] w-[20px] bg-black'></span>
                    <span className='h-[2px]  w-[20px] bg-black'></span>
                  </div>
            </div>
          </div>
    <Hero/>
        </nav>
       </section>
    
    </>
  )
}

export default Nabar
