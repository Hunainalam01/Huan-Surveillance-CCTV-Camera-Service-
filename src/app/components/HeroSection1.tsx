// // import React from 'react'

// // function HeroSection() {
// //   return (
// //     <div>

// //     </div>
// //   )
// // }

// // export default HeroSection

// 'use client'; // Required for Next.js 13+ App Router when using hooks

// import React, { useState, useEffect } from 'react';
// import { Menu, X, ShoppingCart } from 'lucide-react';

// // ==========================================
// // TYPE DEFINITIONS & INTERFACES
// // ==========================================

// /**
//  * Props interface for navigation link component
//  * This defines the shape of data each nav link expects
//  */
// interface NavLinkProps {
//   href: string;
//   children: React.ReactNode
//   onClick?: () => void;
//   className?: string;
// }

// /**
//  * Props interface for button component
//  * Extends HTML button attributes for flexibility
//  */
// interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
//   variant?: 'primary' | 'secondary';
//   size?: 'sm' | 'md' | 'lg';
//   children: React.ReactNode;
//   href?: string; // Optional href for link-style buttons
// }

// /**
//  * Main component props interface
//  * Currently empty but can be extended for customization
//  */
// interface HeroSectionProps {
//   // You can add props here for customization
//   logoText?: string;
//   heroTitle?: string;
//   heroSubtitle?: string;
// }

// // ==========================================
// // REUSABLE COMPONENTS
// // ==========================================

// /*

//  * Reusable Navigation Link Component
//  * Handles consistent styling and hover effects
// //  */
// const NavLink: React.FC<NavLinkProps> = ({
//   href,
//   children,
//   onClick,
//   className = ""
// }) => (
//   <a
//     href={href}
//     onClick={onClick}
//     className={`text-gray-700 hover:text-green-600 font-medium transition-colors relative group ${className}`}
//   >
//     {children}
//     {/* Hover underline animation */}
//     <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-600 transition-all duration-300 group-hover:w-full"></span>
//   </a>
// );

// /**
//  * Reusable Button Component with TypeScript
//  * Supports both button and link behavior
//  */
// const Button: React.FC<ButtonProps> = ({
//   variant = 'primary',
//   size = 'md',
//   children,
//   href,
//   className = "",
//   ...props
// }) => {

//   // Define base styles and variants using TypeScript
//   const baseStyles = "font-semibold rounded-full transition-all duration-300 transform hover:-translate-y-1";
  
//   const variants: Record<string, string> = {
//     primary: "bg-green-600 text-white hover:bg-green-700 hover:shadow-xl",
//     secondary: "border-2 border-white text-white hover:bg-white hover:text-gray-900 hover:shadow-xl"
//   };
  
//   const sizes: Record<string, string> = {
//     sm: "px-4 py-2 text-sm",
//     md: "px-6 py-3 text-base",
//     lg: "px-8 py-4 text-lg"
//   };

//   const buttonClass = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;
  
//   // Return link if href is provided, otherwise return button
//   if (href) {
//     return (
//       <a href={href} className={buttonClass}>
//         {children}
//       </a>
//     );
//   }

//   //   return (
//   //     <button className={buttonClass} {...props}>
//   //       {children}
//   //     </button>
//   //   );
//   // };

//   // ==========================================
//   // MAIN HERO SECTION COMPONENT
//   // ==========================================
  
//   const HeroSection: React.FC<HeroSectionProps> = () => {
//     // ==========================================
//     // STATE MANAGEMENT WITH TYPESCRIPT
//     // ==========================================
    
//     /**
//      * State for mobile menu toggle
//      * TypeScript automatically infers boolean type
//      */
//     const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

//     /**
//      * State for navbar scroll effect
//      * Explicit boolean typing for clarity
//     */
//     const [isScrolled, setIsScrolled] = useState<boolean>(false);
    
//     // ==========================================
//     // EFFECTS AND EVENT HANDLERS
//     // ==========================================
    
//     /**
//      * Effect to handle navbar background change on scroll
//      * Includes proper TypeScript event typing and cleanup
//     //  */
//     useEffect(() => {
//       // Event handler with proper TypeScript typing
//       const handleScroll = (): void => {
//         // Change navbar appearance after scrolling 50px
//         setIsScrolled(window.scrollY > 50);
//       };
      
//       // Add scroll event listener
//       window.addEventListener('scroll', handleScroll);
      
//       // Cleanup function to remove event listener
//       // Critical for preventing memory leaks
//       return (): void => {
//         window.removeEventListener('scroll', handleScroll);
//       };
//     }, []); // Empty dependency array - effect runs once on mount
    
//     /**
//      * Function to toggle mobile menu
//      * TypeScript void return type annotation
//      */
//     const toggleMobileMenu = (): void => {
//       setIsMobileMenuOpen(!isMobileMenuOpen);
//     };
    
//     // /**
//     //  * Function to close mobile menu when link is clicked
//     //  * Useful for mobile UX - closes menu after navigation
//     //  */
//     const closeMobileMenu = (): void => {
//       setIsMobileMenuOpen(false);
//     };
    
//     // ==========================================
//     // COMPONENT RENDER
//     // ==========================================
    
//     return (
//       <div className="relative min-h-screen">
//         {/* 
//         NAVBAR SECTION 
//         - Fixed position for sticky navigation
//         - Conditional styling based on scroll state using TypeScript
//         - Glass morphism effect with backdrop blur
//       */}
//         <import React, { useState, useEffect } from "react";

//           className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
//             ? 'bg-white/95 backdrop-blur-md shadow-lg'
//             : 'bg-white/90 backdrop-blur-sm'
//             }`}
//         >
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="flex justify-between items-center h-16 lg:h-20">

//               {/* LOGO SECTION */}
//               <div className="flex-shrink-0">
//                 <a
//                   href="#"
//                   className="text-2xl font-bold text-green-600 hover:text-green-700 transition-colors"
//                 >
//                   Logo
//                 </a>
//               </div>

//               {/* 
//               DESKTOP NAVIGATION MENU
//               - Hidden on mobile (lg:flex)
//               - Uses our custom NavLink component
//               - TypeScript ensures type safety
//             */}
//               <div className="hidden lg:flex items-center space-x-8">
//                 <NavLink href="#">Home</NavLink>
//                 <NavLink href="#">Products</NavLink>
//                 <NavLink href="#">About</NavLink>
//                 <NavLink href="#">Contact</NavLink>

//                 {/* Cart Icon with TypeScript */}
//                 <a
//                   href="#"
//                   className="text-gray-700 hover:text-green-600 transition-colors flex items-center space-x-1"
//                 >
//                   <ShoppingCart size={20} />
//                   <span className="font-medium">Cart</span>
//                 </a>

//                 {/* Sign In Button using our custom Button component */}
//                 <Button href="#" variant="primary" size="md">
//                   Sign in
//                 </Button>
//               </div>

//               {/* 
//               MOBILE MENU BUTTON
//               - Only visible on mobile (lg:hidden)
//               - TypeScript event handling
//               - Accessibility attributes
//             */}
//               <div className="lg:hidden">
//                 <button
//                   onClick={toggleMobileMenu}
//                   className="text-gray-700 hover:text-green-600 focus:outline-none focus:text-green-600 transition-colors"
//                   aria-label="Toggle mobile menu"
//                   aria-expanded={isMobileMenuOpen} // Accessibility
//                   type="button" // Explicit button type
//                 >
//                   {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
//                 </button>
//               </div>
//             </div>
//           </div>

//           {/* 
//           MOBILE MENU DROPDOWN
//           - Conditional rendering based on TypeScript state
//           - Smooth animations with Tailwind
//           - Uses our custom NavLink component for consistency
//         */}
//           <div
//             className={`lg:hidden transition-all duration-300 overflow-hidden ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
//               }`}
//             aria-hidden={!isMobileMenuOpen} // Accessibility
//           >
//             <div className="px-4 pt-2 pb-4 space-y-2 bg-white/95 backdrop-blur-md shadow-lg">
//               <NavLink
//                 href="#"
//                 onClick={closeMobileMenu}
//                 className="block px-3 py-2 hover:bg-green-50 rounded-lg"
//               >
//                 Home
//               </NavLink>
//               <NavLink
//                 href="#"
//                 onClick={closeMobileMenu}
//                 className="block px-3 py-2 hover:bg-green-50 rounded-lg"
//               >
//                 Products
//               </NavLink>
//               <NavLink
//                 href="#"
//                 onClick={closeMobileMenu}
//                 className="block px-3 py-2 hover:bg-green-50 rounded-lg"
//               >
//                 About
//               </NavLink>
//               <NavLink
//                 href="#"
//                 onClick={closeMobileMenu}
//                 className="block px-3 py-2 hover:bg-green-50 rounded-lg"
//               >
//                 Contact
//               </NavLink>

//               {/* Mobile Cart Link */}
//               <a
//                 href="#"
//                 onClick={closeMobileMenu}
//                 className="flex items-center space-x-2 px-3 py-2 text-gray-700 hover:text-green-600 hover:bg-green-50 rounded-lg font-medium transition-colors"
//               >
//                 <ShoppingCart size={18} />
//                 <span>Cart</span>
//               </a>

//               {/* Mobile Sign In Button */}
//               <div className="pt-2">
//                 <Button
//                   href="#"
//                   variant="primary"
//                   size="md"
//                   className="w-full mx-3"
//                   onClick={closeMobileMenu}
//                 >
//                   Sign in
//                 </Button>
//               </div>
//             </div>
//           </div>
//         </nav>

//         {/* 
//         HERO SECTION
//         - Full viewport height with proper TypeScript styling
//         - Responsive design with Tailwind classes
//         - Background with CSS-in-JS for complex styling
//       */}
//         <div
//           className="min-h-screen flex items-center justify-center relative pt-16 lg:pt-20"
//           style={{
//             // Complex background with TypeScript string template
//             background: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), 
//                        url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="%23000"/><circle cx="600" cy="400" r="200" fill="%23333" opacity="0.3"/><rect x="500" y="300" width="200" height="200" rx="100" fill="%23444" opacity="0.5"/></svg>')`,
//             backgroundSize: 'cover',
//             backgroundPosition: 'center',
//             backgroundAttachment: 'fixed' // Parallax effect
//           }}
//         >
//           {/* 
//           HERO CONTENT CONTAINER
//           - Centered content with responsive spacing
//           - TypeScript ensures proper component structure
//         */}
//           <div className="text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
//             {/* 
//             MAIN HEADING
//             - Responsive typography with Tailwind
//             - Custom inline styles for text shadow
//             - TypeScript string interpolation
//           */}
//             <h1
//               className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight animate-fade-in-up"
//               style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.7)' }}
//             >
//               <span className="block mb-2">
//                 Next-Level Security,
//               </span>
//               <span className="block">
//                 Anytime, Anywhere
//               </span>
//             </h1>

//             {/* 
//             SUBTITLE TEXT
//             - Responsive sizing and spacing
//             - Opacity for visual hierarchy
//             - Maximum width for readability
//           */}
//             <p className="text-lg sm:text-xl md:text-2xl text-white/95 mb-8 max-w-2xl mx-auto animate-fade-in-up animation-delay-300">
//               Cutting-edge CCTV solutions for ultimate peace of mind
//             </p>

//             {/* 
//             CALL-TO-ACTION BUTTONS
//             - Uses our custom Button component
//             - Responsive layout (stacked on mobile, inline on desktop)
//             - TypeScript ensures prop type safety
//           */}
//             <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up animation-delay-600">
//               <Button
//                 href="#"
//                 variant="primary"
//                 size="lg"
//                 className="w-full sm:w-auto"
//               >
//                 Shop Now
//               </Button>
//               <Button
//                 href="#"
//                 variant="secondary"
//                 size="lg"
//                 className="w-full sm:w-auto"
//                 >
//                 View Products
//               </Button>
//             </div>
//           </div>
//         </div>

//         {/* 
//         CUSTOM ANIMATIONS WITH CSS-IN-JS
//         - TypeScript JSX styling approach
//         - Keyframe animations for smooth entrance effects
//         - Staggered animation delays for better UX
//         */}
//         {/* <style jsx>{` */}
//         {/* @keyframes fade-in-up {
//           from {
//             opacity: 0;
//             transform: translateY(30px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//           }
          
//           .animate-fade-in-up {
//             animation: fade-in-up 1s ease-out forwards;
//             }
            
//             .animation-delay-300 {
//               animation-delay: 0.3s;
//               opacity: 0;
//               }
              
//               .animation-delay-600 {
//                 animation-delay: 0.6s;
//                 opacity: 0;
//                 }
//                 `}</style> */}
//       </div>
//     );
//   };
  
  
//   export default HeroSection;
  

// // ==========================================
// // FILE USAGE INSTRUCTIONS FOR TSX
// // ==========================================

// /*
// // SAVE THIS FILE AS: components/HeroSection.tsx

// // FOLDER STRUCTURE:
// // src/
// //   components/
// //     HeroSection.tsx  ← Save this component here
// //   app/
// //     page.tsx         ← Import and use the component here

// // USAGE EXAMPLE IN YOUR PAGE.TSX:

// // import HeroSection from '@/components/HeroSection';

// // export default function Home() {
// //   return (
// //     <main className="min-h-screen">
// //       <HeroSection />
// //     </main>
// //   );
// // }

// REQUIRED DEPENDENCIES:
// npm install lucide-react
// npm install -D typescript @types/react @types/node

// TAILWIND CSS SETUP:
// Make sure your tailwind.config.js includes:
// module.exports = {
//   content: [
//     // "./src/**///.{js,ts,jsx,tsx}",
// //   ],
// //   theme: {
// //     extend: {}
// //   },
// // };