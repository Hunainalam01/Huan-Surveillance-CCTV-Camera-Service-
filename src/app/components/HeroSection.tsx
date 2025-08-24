import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

function HeroSection() {

    const [isScrolled, setIsScrolled] = useState<boolean>(false);

    useEffect(() => {
        // Event handler
        const handleScroll = (): void => {
            setIsScrolled(window.scrollY > 50);
        };

        // Attach listener
        window.addEventListener("scroll", handleScroll);

        // ✅ Cleanup listener on unmount
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <div>

            <div className='bg-hero-image relative min-h-screen min-w-screen bg-gray-400'>
                {/* NAVBAR */}
                <nav
                    className={`fixed left-0 right-0 z-100 transition-all duration-500 
    ${isScrolled ? 'top-0 bg-white shadow-md backdrop-blur-md' : 'sm:top-6 top-0 bg-transparent'}`}
                >


                {/* <hr className="border-2 border-[#4caf50]" /> */}

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between items-center h-16 lg:h-20 ">
                            {/* Logo */}
                            <div className="flex shrink-0">
                                <Link href="/" className="text-white  text-2xl font-bold hover:text-gray-700 transition-colors duration-300">
                                    {/* <Image src="/logo.png" alt="Logo" height={50} width={50} className="h-8 w-auto" /> */}
                                    Logo
                                </Link>
                            </div>

                            {/* navigation */}
                            <div className="hidden lg:flex items-center justify-center space-x-8 text-white text-xl">
                                <Link href="/">Home</Link>
                                <Link href="/products">Products</Link>
                                <Link href="/about">About</Link>
                                <Link href="/contact">Contact</Link>
                            </div>

                        </div>

                    </div>

                </nav>

                {/* HERO SECTION */}
                <section className="relative flex justify-center items-center flex-col min-h-screen bg-hero-pattern bg-cover bg-center">
                    {/* <div className="absolute inset-0 bg-black opacity-40">helloe </div> */}
                    <div className="relative z-10 p-8 text-white border-white border-2 ">
                        <h1 className="text-3xl sm:text-6xl md:text-8xl text-center font-bold tracking-wide ">Next-Level <span className="text-[#4caf50]"> Security,</span> <br /> Anytime, AnyWhere</h1>
                        <p className="mt-6 sm:text-xl text-md text-center">Cutting-edge CCTV solutions for ultimate peace of mind
                            Britannia Fire & Security is one of the UK’s leading companies for the design, installation and maintenance of fire and security systems
                        </p>
                    </div>


                    {/* BUTTON SECTION  */}
                    <div className="relative flex flex-col gap-4 md:flex-row  justify-center items-center mt-8 sm:gap-8 border-2 border-orange-100 w-[90%] mx-auto ">
                        <div className="">
                            <button className="border-[1px]sm:w-[65%]  font-myFont text-white font-semibold text-xl z-10 py-4 px-6  tex rounded-lg transition-colors duration-300 bg-[#4caf50] hover:text-white">
                                Get In Touch
                            </button>
                        </div>
                        <div className="">
                            <button className="border-[1px]sm:w-[65%]  font-myFont text-white font-semibold lg:text-xl z-10 py-4 px-6 border-2 border-r-[#4caf50] rounded-lg transition-colors duration-300 hover:bg-[#4caf50]">
                                Our Services
                            </button>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    )
}

export default HeroSection
