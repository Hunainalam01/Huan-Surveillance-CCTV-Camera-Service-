import React from 'react';
import Image from 'next/image';
import AboutImg from '../../../public/Home/about 1.jpg'


const AboutUsSection = () => {
    return (
        <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-white">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center ">

                {/* Left Column - Image */}
                <div className="relative order-2 lg:order-1">
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                        <Image
                            src={AboutImg}
                            height={600}
                            width={600}
                            alt="CCTV Security Camera"
                            className="w-full h-auto object-cover rounded-2xl"
                        />
                    </div>
                </div>

                {/* Right Column - Content */}
                <div className="space-y-6 order-1 lg:order-2">
                    {/* Section Header */}
                    <div>
                        <div className="w-16 h-1 bg-green-500 mb-4"></div>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                            About us
                        </h2>
                    </div>

                    {/* Description */}
                    <div className="space-y-4 text-gray-600 text-base sm:text-lg leading-relaxed">
                        <p>
                            We specialize in advanced CCTV camera solutions. Our products are built for reliability, clarity, and ease of use.
                        </p>
                        <p>
                            Trusted by homes and businesses worldwide. Your security is our top priority.
                        </p>
                    </div>

                    {/* Statistics */}
                    <div className="grid grid-cols-2 gap-6 sm:gap-8 py-6">
                        {/* Happy Customers */}
                        <div className="text-center sm:text-left">
                            <div className="flex items-center justify-center sm:justify-start mb-3">
                                {/* People Icon */}
                                <div className="relative">
                                    <svg className="w-8 h-8 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A1.5 1.5 0 0 0 18.54 8H16.54c-.31 0-.62.07-.91.2l-1.48.65C13.8 8.98 13.4 9 13 9s-.8-.02-1.15-.15L10.37 8.2c-.29-.13-.6-.2-.91-.2H8.46c-.8 0-1.54.5-1.8 1.26L4.5 16H7v6h2v-4.5h2V22h2v-6h2V22h2zM12.5 11.5c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5S11 9.17 11 10s.67 1.5 1.5 1.5z" />
                                    </svg>
                                    {/* Stars */}
                                    <div className="absolute -top-2 -right-3 flex space-x-0.5">
                                        <svg className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                        <svg className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                        <svg className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                            <div className="text-3xl sm:text-4xl font-bold text-gray-900">1234</div>
                            <div className="text-green-500 font-medium text-sm sm:text-base">Happy Customers</div>
                        </div>

                        {/* Products Sold */}
                        <div className="text-center sm:text-left">
                            <div className="flex items-center justify-center sm:justify-start mb-3">
                                {/* Building/Products Icon */}
                                <div className="relative">
                                    <svg className="w-8 h-8 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                    </svg>
                                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full"></div>
                                </div>
                            </div>
                            <div className="text-3xl sm:text-4xl font-bold text-gray-900">1234</div>
                            <div className="text-green-500 font-medium text-sm sm:text-base">Products Sold</div>
                        </div>
                    </div>

                    {/* CTA Button */}
                    <div className="pt-4">
                        <button className="bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                            Explore More
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutUsSection;