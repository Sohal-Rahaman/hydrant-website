import React from 'react';

// Define the steps with updated descriptions and placeholders for icons (emojis)
const processSteps = [
  { icon: '📱', title: 'Order Placed', desc: 'Securely place your order via the Hydrant 2.O app.' },
  { icon: '🧼', title: 'Washed & Cleaned', desc: 'Jars are thoroughly washed and hygienically sanitized.' },
  { icon: '💧', title: 'Refilled & Sealed', desc: 'Filled with pure RO water and sealed for safety and quality.' },
  { icon: '🚚', title: 'Doorstep Delivery', desc: 'Delivered quickly to your door, with zero delivery cost.' }
];

const Process = () => {
  return (
    <section className="py-20 bg-gray-50 overflow-hidden" id="process">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- Header --- */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Our Clean & Hygienic Process
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Pure, clean water delivered right to you. The entire journey is monitored for quality and hygiene.
          </p>
        </div>
        
        {/* --- Process Flow Container --- */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 relative">
          
          {/* 1. Animated Connector Line (The Light Effect) */}
          {/* The line is positioned behind the steps (z-0) */}
          <div className="hidden md:block absolute top-1/4 left-0 right-0 h-1 bg-gray-200 z-0">
            {/* This div applies the animated light effect using custom CSS */}
            <style jsx>{`
              @keyframes flow-light {
                0% { background-position: -200% 0; }
                100% { background-position: 200% 0; }
              }
              .animated-light {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: linear-gradient(
                  90deg, 
                  transparent 0%, 
                  #60a5fa 50%, /* Blue light effect */
                  transparent 100%
                );
                background-size: 200% 100%;
                animation: flow-light 4s linear infinite; /* 4 seconds for one full pass */
                opacity: 0.7;
              }
            `}</style>
            <div className="animated-light"></div>
          </div>
          
          {/* 2. Process Steps */}
          {processSteps.map((step, index) => (
            <div 
              key={index} 
              className="relative group text-center z-10 p-4 transition duration-300 hover:bg-white rounded-lg hover:shadow-lg"
            >
              {/* Step Icon Container (Dot) */}
              <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-blue-600 text-white text-3xl font-extrabold shadow-xl ring-4 ring-blue-200 transition duration-500 group-hover:bg-blue-700 group-hover:scale-105">
                {step.icon}
              </div>

              {/* Step Number (Badge) */}
              <div className="absolute top-0 right-0 md:right-auto md:left-1/2 md:-translate-x-1/2 bg-blue-500 text-white rounded-full h-6 w-6 text-xs font-bold flex items-center justify-center border-2 border-white shadow-md">
                {index + 1}
              </div>

              <h3 className="mt-4 font-bold text-lg text-gray-900 mb-1">{step.title}</h3>
              <p className="text-sm text-gray-600 px-2">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;