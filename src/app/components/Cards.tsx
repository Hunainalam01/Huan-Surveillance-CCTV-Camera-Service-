import React from 'react'
import { Wifi, Shield, Headphones } from 'lucide-react';




const SecurityCards = () => {
  const cards = [
    {
      id: 1,
      title: "Home Security",
      description: "Protect what matters most with advanced home surveillance solutions. Our cutting-edge cameras ensure your loved ones and property are always secure—day or night, indoors or outdoors.",
      icon: <Wifi className="w-6 h-6 text-white" />,
      number: "01"
    },
    {
      id: 2,
      title: "Access Control",
      description: "Take full control of who enters your space. With intelligent access management, monitor and authorize entry in real-time, ensuring only trusted individuals are allowed in.",
      icon: <Shield className="w-6 h-6 text-white" />,
      number: "02"
    },
    {
      id: 3,
      title: "24/7 Monitoring",
      description: "Stay connected anytime, anywhere. Our system provides continuous 24/7 monitoring, giving you peace of mind with live alerts, remote access, and uninterrupted protection around the clock.",
      icon: <Headphones className="w-6 h-6 text-white" />,
      number: "03"
    }
  ];

  return (
<div className="min-h-auto py-14 bg-black p-4 flex items-center justify-center">      {/* Main container - responsive grid */}
      <div className="w-full max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">

          {cards.map((card, index) => (
            <div
              key={card.id}
              className={`
                bg-white backdrop-blur-sm rounded-2xl p-8 
                transform transition-all duration-300 ease-out
                hover:scale-105 hover:shadow-2xl 
                shadow-lg border border-[#4caf50]
                min-h-[280px] sm:min-h-[320px]
                flex flex-col 
                ${index < cards.length - 1 ? 'relative' : ''}
              group   `}
            >
              {/* Card Header - Icon and Number */}
              <div className="flex items-center justify-between mb-6">
                {/* Icon */}
                <div className="w-12 h-12 from-green-400 to-green-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/20 ">
                  {React.cloneElement(card.icon, { className: "w-10 h-10 text-[#4caf50] transition-colors duration-300 group-hover:text-[#4caf50]" })}
                  {/* ✅ added hover effect only for icon */}
                </div>

                {/* Number */}
                <span className="text-4xl sm:text-5xl font-black text-black opacity-90 transition-colors duration-300 group-hover:text-[#4caf50]">
                  {card.number}
                </span>
              </div>

              {/* Card Content */}
              <div className="flex-1 flex flex-col ">
                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-bold  text-black mb-4 leading-tight transition-colors duration-300 group-hover:text-[#4caf50]">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed flex-1">
                  {card.description}
                </p>
              </div>

              {/* Divider line (hidden on mobile, visible on larger screens) */}
              {index < cards.length - 1 && (
                <div className="hidden lg:block absolute -right-3 top-1/2 transform -translate-y-1/2 w-0.5 h-1/2 bg-gradient-to-b from-transparent via-gray-300 to-transparent opacity-30"></div>
              )}
            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default SecurityCards;
