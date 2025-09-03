import Image from 'next/image';
import React from 'react';
import chooseUsImage from '../../../public/Home/chooseUs.png'

const WhyChooseUs = () => {
    const features = [
        {
            icon: (
                <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
            ),
            label: "Trusted",
            title: "Security"
        },
        {
            icon: (
                <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
            ),
            label: "Quality",
            title: "Services"
        },
        {
            icon: (
                <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
            ),
            label: "Smart",
            title: "System"
        },
        {
            icon: (
                <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 109.75 9.75A9.75 9.75 0 0012 2.25z" />
                </svg>
            ),
            label: "24/7",
            title: "Support"
        }
    ];

    return (
        <section className="py-16 ">
            <div className="flex flex-col lg:flex-row">
                {/* Left Side - Content */}
                <div className="w-full lg:w-1/2 bg-white flex items-center px-6 sm:px-8 lg:px-16 py-12">
                    <div className="max-w-xl w-full">
                        {/* Green Line */}
                        <div className="w-16 h-1 bg-green-500 mb-6"></div>

                        {/* Main Heading */}
                        <h2 className="text-4xl lg:text-5xl font-bold text-black mb-6 leading-tight">
                            Why Choose Us
                        </h2>

                        {/* Description */}
                        <div className="mb-8 space-y-4">
                            <p className="text-gray-700 text-lg leading-relaxed">
                                Trusted by thousands for unbeatable security and innovation.
                            </p>
                            <p className="text-gray-700 text-lg leading-relaxed">
                                We deliver cutting-edge technology with reliable support you can count on.
                            </p>
                        </div>

                        {/* Features Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {features.map((feature, index) => (
                                <div key={index} className="flex items-center space-x-4 group">
                                    {/* Icon */}
                                    <div className="w-14 h-14 bg-green-50 rounded-lg flex items-center justify-center group-hover:bg-green-100 transition-colors duration-300">
                                        {feature.icon}
                                    </div>

                                    {/* Text */}
                                    <div>
                                        <p className="text-sm text-green-500 font-medium mb-1">
                                            {feature.label}
                                        </p>
                                        <h3 className="text-xl font-bold text-black">
                                            {feature.title}
                                        </h3>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Side - Image Container */}
                <div className="w-full lg:w-1/2">
                    <div className="w-full h-86 lg:h-[600px] flex items-center justify-center ">
                     

                            <Image
                                src={chooseUsImage}
                                height={600}
                                width={600}
                                alt="CCTV Security Camera"
                                className="w-full h-fu    object-cover"
                            />

                            {/* 
              <p className="text-lg mb-2">Your CCTV Image Here</p>
              <p className="text-sm">Use Next.js Image component</p> */}

                         
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;