import React from 'react';
// import { Facebook, Twitter, Instagram, Linkedin, Youtube, FacebookIcon, Target, Globe, SeparatorVerticalIcon } from 'lucide-react';
import Link from 'next/link';


// Custom SVG brand icons since React Icons isn't available in this environment
const FacebookIcon = () => (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
);

const TwitterIcon = () => (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
    </svg>
);

const InstagramIcon = () => (
    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
);

// const LinkedinIcon = () => (
//     <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
//         <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
//     </svg>
// );

// const YoutubeIcon = () => (
//     <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
//         <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
//     </svg>
// );

const Footer = () => {
    return (
        <footer className="bg-black text-gray-300 px-4 py-12">
            {/* Main footer content container */}
            <div className="max-w-6xl mx-auto">
                {/* Footer links grid - responsive: 1 col on mobile, 2 cols on sm, 5 cols on lg */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">

                    {/* Product Column */}
                    <div className="space-y-4">
                        <h3 className="text-white font-semibold text-lg mb-4">Product</h3>
                        <nav className="flex flex-col space-y-3">
                            <a href="#" className="hover:text-white transition-colors duration-200">Features</a>
                            <a href="#" className="hover:text-white transition-colors duration-200">Pricing</a>
                            <a href="#" className="hover:text-white transition-colors duration-200">Case studies</a>
                            <a href="#" className="hover:text-white transition-colors duration-200">Reviews</a>
                            <a href="#" className="hover:text-white transition-colors duration-200">Updates</a>
                        </nav>
                    </div>

                    {/* Company Column */}
                    <div className="space-y-4">
                        <h3 className="text-white font-semibold text-lg mb-4">Company</h3>
                        <nav className="flex flex-col space-y-3">
                            <a href="#" className="hover:text-white transition-colors duration-200">About</a>
                            <a href="#" className="hover:text-white transition-colors duration-200">Contact us</a>
                            <a href="#" className="hover:text-white transition-colors duration-200">Careers</a>
                            <a href="#" className="hover:text-white transition-colors duration-200">Culture</a>
                            <a href="#" className="hover:text-white transition-colors duration-200">Blog</a>
                        </nav>
                    </div>

                    {/* Support Column */}
                    <div className="space-y-4">
                        <h3 className="text-white font-semibold text-lg mb-4">Support</h3>
                        <nav className="flex flex-col space-y-3">
                            <a href="#" className="hover:text-white transition-colors duration-200">Getting started</a>
                            <a href="#" className="hover:text-white transition-colors duration-200">Help center</a>
                            <a href="#" className="hover:text-white transition-colors duration-200">Server status</a>
                            <a href="#" className="hover:text-white transition-colors duration-200">Report a bug</a>
                            <a href="#" className="hover:text-white transition-colors duration-200">Chat support</a>
                        </nav>
                    </div>

                    {/* Downloads Column */}
                    <div className="space-y-4">
                        <h3 className="text-white font-semibold text-lg mb-4">Downloads</h3>
                        <nav className="flex flex-col space-y-3">
                            <a href="#" className="hover:text-white transition-colors duration-200">iOS</a>
                            <a href="#" className="hover:text-white transition-colors duration-200">Android</a>
                            <a href="#" className="hover:text-white transition-colors duration-200">Mac</a>
                            <a href="#" className="hover:text-white transition-colors duration-200">Windows</a>
                            <a href="#" className="hover:text-white transition-colors duration-200">Chrome</a>
                        </nav>
                    </div>

                    {/* Newsletter Column - spans 2 cols on lg screens for better layout */}
                    <div className="sm:col-span-2 lg:col-span-1 space-y-4">
                        <h3 className="text-white font-semibold text-lg mb-4">Subscribe to our newsletter</h3>
                        <p className="text-sm mb-6 leading-relaxed">
                            Lorem ipsum dolor sit amet consectetur adipiscing elit aliquam mauris sed ma
                        </p>

                        {/* Newsletter signup form */}
                        <div className="space-y-4">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full px-4 py-3 rounded-full bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all duration-200"
                            />
                            <button className="w-full sm:w-auto px-8 py-3 bg-green-500 hover:bg-green-600 text-white font-medium rounded-full transition-colors duration-200">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom section with copyright and social links */}
                <div className="border-t border-gray-800 pt-8">
                    <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">

                        {/* Copyright text */}
                        <p className="text-sm text-gray-500">
                            Copyright © 2025| All Rights Reserved
                        </p>

                        {/* Social media icons - horizontal on all screens */}
                        <div className="flex items-center space-x-4">
                            {/* Facebook */}

                            <Link href={'https://www.facebook.com/profile.php?id=61579227058755'} target="_blank" rel='noopener noreferrer'
                                className="w-8 h-8 bg-green-500 rounded flex items-center justify-center hover:bg-green-600 transition-colors duration-200 text-white"
                            >
                                <FacebookIcon />
                            </Link>

                            <Link href={'https://twitter.com/yourprofile'} target="_blank" rel='noopener noreferrer'
                                className="w-8 h-8 bg-green-500 rounded flex items-center justify-center hover:bg-green-600 transition-colors duration-200 text-white"
                            >
                                <TwitterIcon />
                            </Link>

                            <Link href={'https://www.instagram.com/yourprofile'} target="_blank" rel='noopener noreferrer'
                                className="w-8 h-8 bg-green-500 rounded flex items-center justify-center hover:bg-green-600 transition-colors duration-200 text-white"
                            >
                                <InstagramIcon />
                            </Link>

                            {/* <Link href={'https://www.linkedin.com/in/yourprofile'} target="_blank" rel='noopener noreferrer'
                                className="w-8 h-8 bg-green-500 rounded flex items-center justify-center hover:bg-green-600 transition-colors duration-200 text-white"
                            >
                                <LinkedInIcon />
                            </Link>

                            <Link href={'https://www.youtube.com/yourprofile'} target="_blank" rel='noopener noreferrer'
                                className="w-8 h-8 bg-green-500 rounded flex items-center justify-center hover:bg-green-600 transition-colors duration-200 text-white"
                            >
                                <YouTubeIcon />
                            </Link> */}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;