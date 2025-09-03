import Image from 'next/image';
import React from 'react'
import VisionImage from '../../../public/Home/cctv 4.jpg'

function About() {
    const services = [
        {
            icon: (
                <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                </svg>
            ),
            title: "Wide Range Installation",
        },
        {
            icon: (
                <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
            ),
            title: "Affordable In Market",
        }, {
            icon: (
                <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.031 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
            ),
            title: "Advance Security Solutions",
        },
        {
            icon: (
                <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            ),
            title: "Fast & Reliable Solution",
        }
    ]

    return (
        <div>
            {/*  HEADER SECTION */}
            <div className='about-hero-image h-[65vh] sm:h-[40vh] md:h-[45vh] lg:h-[45vh] xl:h-[40vh] relative w-full overflow-hidden'>
                <section className="relative flex justify-center items-center flex-col h-full bg-hero-pattern bg-cover bg-center bg-no-repeat">
                    {/* Light overlay - image will be slightly visible */}
                    <div className="absolute inset-0 bg-[rgb(21,43,22)] opacity-75"></div>

                    <div className="relative z-10 text-white w-[90%] sm:w-[88%] md:w-[85%] lg:w-[80%] xl:w-[75%] mx-auto px-3 sm:px-4 md:px-6 py-4">
                        <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl text-center font-bold tracking-wide leading-tight mb-2 sm:mb-3 md:mb-4">
                            <span className="text-[#00c951]">Safeguarding</span> What Matters Most

                            <span className="sm:hidden"> </span>
                        </h1>
                        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-center leading-relaxed max-w-full px-1 sm:px-2">
                            Welcome to CCTV Market! We specialize in providing reliable CCTV camera installation
                            services tailored to your security needs. Our experienced team is committed to delivering
                            top-quality surveillance solutions using the latest technology, ensuring your home,
                            office, or business stays safe and protected around the clock.
                        </p>
                    </div>
                </section>
            </div>

            {/* OUR SPECIALTIES SECTION */}
            <div className="min-h-[50vh] py-16 px-4 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center lg:items-stretch">

                        {/* LEFT SIDE - Text Content */}
                        <div className="w-full lg:w-1/2 flex flex-col justify-center">
                            <div className="bg-white p-8 rounded-2xl shadow-[2px_3px_7px_2px_rgba(0,_0,_0,_0.2)] h-full">
                                <h1 className="text-black text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-wide leading-tight mb-6">
                                    Our Specialties
                                </h1>
                                <h4 className="text-xl font-semibold text-start mb-4 text-gray-800">
                                    We are able to design and implement security systems that address specific challenges
                                </h4>
                                <p className="text-gray-700 text-start leading-relaxed">
                                    At CCTV Services, we provide tailored security solutions designed to meet the unique
                                    needs of different industries and professions. With expert knowledge and advanced technology,
                                    we deliver reliable, cutting-edge surveillance systems to ensure your environment stays safe and secure.
                                </p>
                            </div>
                        </div>

                        {/* RIGHT SIDE - Service Cards */}
                        <div className="w-full lg:w-1/2">
                            <div className="bg-white p-6 rounded-2xl shadow-[2px_3px_7px_2px_rgba(0,_0,_0,_0.2)] h-full">
                                {/* 2x2 Grid Layout */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 h-full">

                                    {services.map((service, index) => (
                                        <div key={index} className="bg-gray-100 hover:bg-gray-200 rounded-lg p-4 text-center transition-all duration-300 hover:shadow-md flex flex-col justify-between">
                                            <div>
                                                {/* Icon */}
                                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                                                    {service.icon}
                                                </div>
                                                {/* Title */}
                                                <h3 className="text-lg font-bold mb-2 text-gray-800 leading-tight">
                                                    {service.title}
                                                </h3>
                                            </div>
                                            {/* Button */}
                                            <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 w-full">
                                                Read more
                                            </button>
                                        </div>
                                    ))}

                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* OUR VISION SECTION  */}

            {/* OUR VISION SECTION */}
            <div className="bg-gray-900 text-white py-16 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

                        {/* LEFT SIDE - Image */}
                        <div className="w-full lg:w-1/2">
                            <div className="relative group">
                                {/* Your Image Here */}
                                <div className="w-full h-[400px] sm:h-[450px] md:h-[500px] lg:h-[550px] rounded-2xl overflow-hidden shadow-2xl relative">
                                    <Image
                                        src={VisionImage}
                                        alt="CCTV Office Setup"
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    />
                                </div>

                                {/* Decorative elements */}
                                <div className="absolute -top-4 -left-4 w-20 h-20 bg-green-500 opacity-20 rounded-full blur-xl"></div>
                                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-green-400 opacity-15 rounded-full blur-xl"></div>
                            </div>
                        </div>

                        {/* RIGHT SIDE - Content */}
                        <div className="w-full lg:w-1/2">
                            <div className="space-y-6">

                                {/* Small heading line */}
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-0.5 bg-green-500"></div>
                                    <span className="text-green-400 text-sm uppercase tracking-wider font-medium">About Us</span>
                                </div>

                                {/* Main Heading */}
                                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                                    <span className="text-green-400">Our</span>
                                    <br />
                                    <span className="text-gray-300">Vision</span>
                                </h1>

                                {/* Sub Heading */}
                                <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-300 leading-relaxed">
                                    Reliable and highest quality security solution
                                </h3>

                                {/* Description */}
                                <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
                                    Mission Customer Satisfaction Reliable and highest quality security solution.
                                    Our first goal is your satisfaction. With each installation, we try to go
                                    above and beyond your expectations, to ensure your security requirements
                                    are handled with professionalism and care. You can depend on us long
                                    after the job is finished because of our dedication to quality and
                                    continuous assistance.
                                </p>

                                {/* CTA Button */}
                                <div className="pt-4">
                                    <button className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg">
                                        Learn More
                                    </button>
                                </div>

                                {/* Stats */}
                                <div className="pt-6 grid grid-cols-2 sm:grid-cols-3 gap-6">
                                    <div className="text-center lg:text-left">
                                        <h4 className="text-2xl font-bold text-green-400">10+</h4>
                                        <p className="text-gray-400 text-sm">Projects Completed</p>
                                    </div>
                                    <div className="text-center lg:text-left">
                                        <h4 className="text-2xl font-bold text-green-400">24/7</h4>
                                        <p className="text-gray-400 text-sm">Support Available</p>
                                    </div>
                                    <div className="text-center lg:text-left">
                                        <h4 className="text-2xl font-bold text-green-400">100%</h4>
                                        <p className="text-gray-400 text-sm">Customer Satisfaction</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

         


            {/* WHY CHOOSE US SECTION */}
            <div className="bg-gray-100 py-16 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-16">

                        {/* LEFT SIDE - Content & Features */}
                        <div className="w-full lg:w-1/2">

                            {/* Header */}
                            <div className="mb-12">
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-16 h-1 bg-green-500"></div>
                                </div>

                                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
                                    <span className="text-green-500">Why</span>
                                    <br />
                                    <span className="text-gray-700">Choose Us</span>
                                </h1>
                            </div>

                            {/* Features List */}
                            <div className="space-y-4">

                                {/* Feature 1 - Expertise and Experience */}
                                <div className="group bg-white rounded-xl shadow-lg border-l-4 border-green-500 p-6 cursor-pointer transition-all duration-300 hover:translate-x-2">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-xl font-bold text-gray-800 flex items-center gap-3">
                                            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center ">
                                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014.846 21H9.154a3.374 3.374 0 00-2.74-1.53l-.548-.547z" />
                                                </svg>
                                            </div>
                                            Expertise and Experience
                                        </h3>
                                        <svg className="w-6 h-6 text-green-500 transform transition-transform duration-300 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </div>
                                    <div className="max-h-0 overflow-hidden transition-all duration-300 group-hover:max-h-40 group-hover:mt-4">
                                        <p className="text-gray-600 leading-relaxed">
                                            Our team brings over 10 years of combined experience in CCTV installation and security solutions.
                                            We have successfully completed 500+ projects across Pakistan, ensuring top-notch quality and reliability
                                            in every installation.
                                        </p>
                                    </div>
                                </div>

                                {/* Feature 2 - Cutting-Edge Technology */}
                                <div className="group bg-white rounded-xl shadow-lg border-l-4 border-green-500 p-6 cursor-pointer transition-all duration-300 hover:translate-x-2">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-xl font-bold text-gray-800 flex items-center gap-3">
                                            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                                                </svg>
                                            </div>
                                            Cutting-Edge Technology
                                        </h3>
                                        <svg className="w-6 h-6 text-green-500 transform transition-transform duration-300 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </div>
                                    <div className="max-h-0 overflow-hidden transition-all duration-300 group-hover:max-h-40 group-hover:mt-4">
                                        <p className="text-gray-600 leading-relaxed">
                                            We use the latest 4K HD cameras, AI-powered motion detection, and cloud storage solutions.
                                            Our advanced technology ensures crystal-clear footage, intelligent alerts, and seamless remote
                                            monitoring from anywhere in the world.
                                        </p>
                                    </div>
                                </div>

                                {/* Feature 3 - Customizable Solutions */}
                                <div className="group bg-white rounded-xl shadow-lg border-l-4 border-green-500 p-6 cursor-pointer transition-all duration-300 hover:translate-x-2">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-xl font-bold text-gray-800 flex items-center gap-3">
                                            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100-4m0 4v2v-2z" />
                                                </svg>
                                            </div>
                                            Customizable Solutions
                                        </h3>
                                        <svg className="w-6 h-6 text-green-500 transform transition-transform duration-300 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </div>
                                    <div className="max-h-0 overflow-hidden transition-all duration-300 group-hover:max-h-40 group-hover:mt-4">
                                        <p className="text-gray-600 leading-relaxed">
                                            Every security need is unique. We provide fully customizable CCTV solutions tailored to your
                                            specific requirements, whether it&apos;s for residential, commercial, or industrial applications.
                                            From basic monitoring to advanced analytics.
                                        </p>
                                    </div>
                                </div>

                                {/* Feature 4 - 24/7 Monitoring and Support */}
                                <div className="group bg-white rounded-xl shadow-lg border-l-4 border-green-500 p-6 cursor-pointer transition-all duration-300 hover:translate-x-2">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-xl font-bold text-gray-800 flex items-center gap-3">
                                            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                            </div>
                                            24/7 Monitoring and Support
                                        </h3>
                                        <svg className="w-6 h-6 text-green-500 transform transition-transform duration-300 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </div>
                                    <div className="max-h-0 overflow-hidden transition-all duration-300 group-hover:max-h-40 group-hover:mt-4">
                                        <p className="text-gray-600 leading-relaxed">
                                            Round-the-clock monitoring services and technical support ensure your security system
                                            never fails. Our dedicated support team is available 24/7 for maintenance, troubleshooting,
                                            and emergency assistance whenever you need it.
                                        </p>
                                    </div>
                                </div>

                            </div>
                        </div>

                        {/* RIGHT SIDE - Video */}
                        <div className="w-full lg:w-1/2">
                            <div className="sticky top-8">
                                <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                                    <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-500/10 z-10 pointer-events-none"></div>
                                    <video
                                        className="w-full h-[400px] sm:h-[500px] md:h-[600px] object-cover"
                                        autoPlay
                                        muted
                                        loop
                                        controls
                                    >
                                        <source src="/your-video-path-here.mp4" type="video/mp4" />
                                        <source src="/your-video-path-here.webm" type="video/webm" />
                                        Your browser does not support the video tag.
                                    </video>
                                </div>

                             
                            </div>
                        </div>

                    </div>
                </div>
            </div>

        </div>
    );


}

export default About;