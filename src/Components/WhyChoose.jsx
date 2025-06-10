import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import pngImg from "../Assets/Png/Group 39570.png";
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { Leftarrow, Rightarrow } from '../common/icon';

function WhyChoose() {
    return (
        <section>
            <div className="container relative">
                {/* Section Header */}
                <div className="flex gap-1 justify-center">
                    <span className='text_bg_a font-Work_sans text-4 font-semibold'>Modules</span>
                    <span className='block h-[1px] w-[44px] bg-orange-500 mt-4'></span>
                </div>

                <div className="flex justify-center">
                    <h2 className='font-bold font-Work_sans text-[40px] mt-[14px]'>
                        Why Choose <span className='text-[#F56814]'>Maître D?</span>
                    </h2>
                </div>

                {/* Navigation Buttons */}
                <button className='absolute z-10 left-0 w-[30px] max-md:bottom-[-800px] top-[480px] max-md:left-[100px] prevArrow' aria-label="Previous Slide">
                    <Leftarrow  />
                   
                </button>
                <button className='absolute right-0 top-[480px] z-10 max-md:bottom-[-800px] max-md:right-[100px] nextArrow' aria-label="Next Slide">
                    <Rightarrow />
                </button>

                {/* Swiper Carousel */}
                <Swiper
                    navigation={{
                        prevEl: '.prevArrow',
                        nextEl: '.nextArrow',
                    }}
                    loop={true}
                    modules={[Navigation]}
                    className="mySwiper"
                >
                    {/* Repeated Slides (example structure) */}
                    {[1, 2, 3, 4].map((_, index) => (
                        <SwiperSlide key={index}>
                            <div className="flex flex-row flex-wrap items-center max-w-[1016px] mx-auto">
                                <div className="w-6/12 px-3 max-md:w-full">
                                    <img src={pngImg} alt="Customer queue illustration" />
                                </div>
                                <div className="w-6/12 px-3 mt-[78px] max-md:w-full">
                                    <h5 className='max-w-[368px] text-[24px] font-Work_sans font-bold'>
                                        Manage Your <span className='text_bg_a'>Customer Queues</span>
                                    </h5>
                                    <p className='text-4 font-Work_sans max-w-[484px]'>
                                        The Maitre D queue management system is designed to allow your customers to sign up for walk-in appointments and select the services they want ahead of time. The queue will provide them with estimated wait times, costs and will allow them to even select their preferred stylist.
                                    </p>
                                    <p className='text-4 font-Work_sans max-w-[484px] mt-[21px]'>
                                        As the queue gets bigger or smaller, it’s easy to monitor your operations and understand when wait periods are getting too long to service your customer base and to better resource your stores during busy periods. Beat the frustration of your customers ahead of time and help manage how they wait for your services.
                                    </p>
                                    <button className='font-Work_sans font-bold text-[20px] orangee text-white px-[37px] py-3 rounded-[50px] hover:text-black border-[1px] border-orange-500 duration-300 ease-linear 2xl:mb-[227px] max-md:px-[25px] max-md:py-2 mt-[25px]'>
                                        Sign Up Today
                                    </button>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
}

export default WhyChoose;
