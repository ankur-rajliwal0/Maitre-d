import React from 'react'
import TickIcon from "../Assets/Png/Vector (1).png"
import crossIcon from "../Assets/Png/Group.png"
import dimondIcon from "../Assets/Png/Group 39554.png"
import { Dimong } from '../common/icon'
import illups from "../Assets/Png/Ellipse 446.png"
import illups2 from "../Assets/Png/Ellipse 15 (2).png"

function Pricing() {
    return (
        <section>
            <div className="container">
                <div className="flex gap-1 justify-center pt-[191px] max-md:pt-[100px]">
                    <span className='text_bg_a font-Work_sans text-4 font-semibold '>Pricing </span>
                    <span className='block h-[1px] w-[44px] bg-orange-500 mt-4'></span>
                </div>
                <div className="flex justify-center pb-[142px]">   <h2 className='font-bold font-Work_sans text-[40px] mt-[14px]  '>Simple pricing for  <span className='text-[#F56814]'>everyone</span></h2></div>
                <div className="flex flex-row flex-wrap mx-[-12px]   items-center">
                    <div className="md:w-6/12 px-3 w-full">
                        <div className="flex orangeei max-w-[540px] py-[23px] px-[41px] gap-[23px] rounded-t-2xl items-center ">
                            <h5 className='text-white font-Work_sans text-[20px] font-semibold'>Monthly Pricing</h5>
                            <label className="inline-flex items-center cursor-pointer">
                                <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                                <div className="relative w-11 h-6 bg-white border-2 border-[#F56814] rounded-full peer peer-focus:ring-4 peer-focus:ring-[#F56814] peer-checked:border-[#F56814] after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:start-[2px] after:bg-white peer-checked:after:bg-[#F56814] after:border-[#F56814] after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full"></div>

                            </label>
                            <h5 className='text-white font-Work_sans text-[20px] font-semibold'>Yearly Pricing</h5>

                        </div>

                        <div className=" max-w-[540px] px-[42px] py-[35px] flex gap-[29px] flex-col shadow-xl">
                            <div className='flex justify-between items-center'>
                                <span>Queue Management</span> <img src={TickIcon} alt="tickicon" className='w-[]' />
                            </div>
                            <div className='flex justify-between items-center'>
                                <span>Point of Sale</span> <img src={TickIcon} alt="tickicon" className='w-[]' />
                            </div>
                            <div className='flex justify-between items-center'>
                                <span>Barber Management</span> <img src={TickIcon} alt="tickicon" className='w-[]' />
                            </div>
                            <div className='flex justify-between items-center'>
                                <span>Customer Database</span> <img src={TickIcon} alt="tickicon" className='w-[]' />
                            </div>
                            <div className='flex justify-between items-center'>
                                <span>Timesheets</span> <img src={TickIcon} alt="tickicon" className='w-[]' />
                            </div>
                            <div className='flex justify-between items-center'>
                                <span>Pricing Management</span> <img src={TickIcon} alt="tickicon" className='w-[]' />
                            </div>
                            <div className='flex justify-between items-center'>
                                <span>Inventory Management</span> <img src={crossIcon} alt="tickicon" className='w-[]' />
                            </div>
                            <div className='flex justify-between items-center'>
                                <span>Analytics and Reporting</span> <img src={crossIcon} alt="tickicon" className='' />
                            </div>
                        </div>
                    </div>
                    <div className="md:w-6/12 px-3 w-full max-md:mt-5 ">

               
                      <div className=" ">
                          <div className="flex orangeei max-w-[570px] px-[21px] py-[41px] justify-between rounded-xl  relative">
                    <img src={illups2} alt="illups2" className='absolute  right-0 top-2' />
                       <img src={illups} alt="illups" className='absolute  right-0 top-2' />
                            <div> <div className='w-[55px] h-[55px] bg-white flex rounded-full items-center justify-center'><Dimong /></div> </div>
                            <h4 className='text-[48px] text-white font-Work_sans font-semibold max-md:text-[20px] '>$449 <sup>/Month</sup></h4>
                        </div>
                         <button className='font-Work_sans font-bold text-[20px] orangee text-white px-[37px] py-3 rounded-[50px] hover:text-black border-[1px] border-orange-500 duration-300 ease-linear 2xl:mb-[227px] max-md:px-[17px] max-md:py-1 mt-[25px]'>
                                        Buy Now
                                    </button>
                      </div>
               
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Pricing
