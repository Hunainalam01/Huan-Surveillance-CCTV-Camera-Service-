// components/HeroSection.jsx - Updated without navbar
import React from "react";

function HeroSection() {
    return (
        <div className='bg-hero-image relative min-h-screen w-full bg-gray-400'>
            
            {/* HERO SECTION */}
            <section className="relative flex justify-center items-center flex-col min-h-screen bg-hero-pattern bg-cover bg-center">
                {/* Optional overlay */}
                {/* <div className="absolute inset-0 bg-black opacity-40"></div> */}
                
                <div className="relative z-10 py-8 text-white w-[90%] mx-auto">
                    <h1 className="text-3xl sm:text-6xl md:text-8xl text-center font-bold tracking-wide">
                        Next-Level <span className="text-[#4caf50]">Security,</span> 
                        <br /> 
                        Anytime, AnyWhere
                    </h1>
                    <p className="mt-6 sm:text-xl text-md text-center overflow-x-hidden max-w-full">
                        Cutting-edge CCTV solutions for ultimate peace of mind.
                        Britannia Fire & Security is one of the UK&apos;s leading companies for the design, 
                        installation and maintenance of fire and security systems.
                    </p>
                </div>

                {/* BUTTON SECTION  */}
                <div className="relative flex flex-col gap-4 md:flex-row justify-center items-center mt-8 sm:gap-8 w-[90%] mx-auto">
                    <button className="font-semibold text-white text-xl z-10 py-4 px-6 rounded-lg transition-all duration-300 bg-[#4caf50] hover:bg-[#45a049] hover:scale-105">
                        Get In Touch
                    </button>
                    <button className="font-semibold text-white text-xl z-10 py-4 px-6 border-2 border-[#4caf50] rounded-lg transition-all duration-300 hover:bg-[#4caf50] hover:scale-105">
                        Our Services
                    </button>
                </div>
            </section>
        </div>
    );
}

export default HeroSection;