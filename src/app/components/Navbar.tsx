'use client'

// components/Navbar.jsx
import React, { useState, useEffect } from "react";
import Link from "next/link";

function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Navbar will stick to top when scrolling
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []); 

    return (
        <nav
            className={`fixed left-0 right-0 z-90 transition-all duration-300
                ${isScrolled 
                    ? 'top-0 bg-black/90 backdrop-blur-md shadow-lg' 
                    : 'top-0 lg:top-10 bg-black/50 backdrop-blur-sm'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16 lg:h-20">
                    
                    {/* Logo */}
                    <div className="flex shrink-0">
                        <Link 
                            href="/" 
                            className="text-white text-2xl font-bold hover:text-[#4caf50] transition-colors duration-300"
                        >
                            Logo
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center space-x-8">
                        <Link 
                            href="/" 
                            className="text-white hover:text-[#4caf50] transition-colors duration-300 text-lg font-medium"
                        >
                            Home
                        </Link>
                        <Link 
                            href="/about" 
                            className="text-white hover:text-[#4caf50] transition-colors duration-300 text-lg font-medium"
                        >
                            About
                        </Link>
                        <Link 
                            href="/products" 
                            className="text-white hover:text-[#4caf50] transition-colors duration-300 text-lg font-medium"
                        >
                            Products
                        </Link>
                        <Link 
                            href="/contact" 
                            className="text-white hover:text-[#4caf50] transition-colors duration-300 text-lg font-medium"
                        >
                            Contact
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="lg:hidden">
                        <button 
                            className="text-white hover:text-[#4caf50] focus:outline-none focus:text-[#4caf50]"
                            aria-label="Toggle menu"
                        >
                            <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
                                <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                            </svg>
                        </button>
                    </div>

                </div>
            </div>
        </nav>
    );
}

export default Navbar;