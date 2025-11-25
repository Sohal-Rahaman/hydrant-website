import React from 'react';

const Loyalty = () => {
  return (
    <section className="py-20 bg-blue-50/50" id="loyalty">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- Header --- */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Loyalty Rewards Program
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We value our customers. Keep ordering and unlock a <span className="font-bold text-blue-600">Free 20L Jar</span> at every major milestone!
          </p>
        </div>
        
        {/* --- Milestones Container --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Reusable Milestone Card Logic */}
          {[
            { target: 10, label: "1st Milestone", delay: "0s" },
            { target: 20, label: "2nd Milestone", delay: "1s" },
            { target: 30, label: "3rd Milestone", delay: "2s" }
          ].map((milestone, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 relative overflow-hidden transform transition duration-300 hover:scale-105"
            >
              {/* Card Header */}
              <div className="text-center mb-6">
                <h3 className="text-lg font-bold text-gray-500 uppercase tracking-wide">{milestone.label}</h3>
                <div className="text-3xl font-extrabold text-gray-900 mt-1">
                  {milestone.target}th Order
                </div>
                <div className="text-green-600 font-bold text-sm mt-1 bg-green-50 inline-block px-3 py-1 rounded-full">
                  Free 20L Water Jar
                </div>
              </div>

              {/* --- THE ANIMATION TRACK (0 to 9 Orders) --- */}
              <div className="mb-6">
                <div className="flex justify-between items-end mb-2">
                   <span className="text-xs font-semibold text-gray-400">Start</span>
                   <span className="text-xs font-bold text-blue-600 animate-pulse">Filling up...</span>
                </div>
                
                {/* Visual Track */}
                <div className="flex justify-between items-center gap-1">
                  {/* Create 9 'Order' Dots */}
                  {[...Array(9)].map((_, i) => (
                    <div key={i} className="relative w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                       {/* The Filling Animation Bar */}
                       <div 
                         className="absolute top-0 left-0 h-full bg-green-500 rounded-full"
                         style={{
                           width: '100%',
                           animation: `fill-bar 2s ease-out forwards infinite`,
                           animationDelay: `${(i * 0.2)}s`, // Stagger the animation
                           transformOrigin: 'left',
                           opacity: 0,
                           animationFillMode: 'forwards'
                         }}
                       ></div>
                    </div>
                  ))}
                  
                  {/* The 10th Item (The Arrow to the Gift) */}
                  <div className="text-gray-300">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7"></path></svg>
                  </div>
                </div>
              </div>

              {/* --- THE REWARD BOX (Unlocks at end) --- */}
              <div className="relative bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-dashed border-orange-200 rounded-xl p-4 text-center">
                 {/* Glowing Backlight Effect */}
                 <div className="absolute inset-0 bg-yellow-400 blur-xl opacity-0 animate-pulse" style={{ animationDelay: '2.5s' }}></div>
                 
                 <div className="relative z-10">
                    <div className="text-5xl mb-2 filter drop-shadow-sm animate-bounce" style={{ animationDuration: '3s' }}>
                       🎁
                    </div>
                    <p className="font-bold text-gray-800">UNLOCKED!</p>
                    <p className="text-xs text-gray-500">Free Refill Coupon</p>
                 </div>
              </div>

            </div>
          ))}
        </div>

        {/* --- Custom CSS for the staggered fill animation --- */}
        <style>
          {`
          @keyframes fill-bar {
            0% { transform: scaleX(0); opacity: 0.5; }
            50% { transform: scaleX(1); opacity: 1; }
            90% { transform: scaleX(1); opacity: 1; }
            100% { transform: scaleX(1); opacity: 0; } /* Fade out to restart loop */
          }
          `}
        </style>

        <p className="mt-12 text-sm text-gray-500 italic text-center">
            *Terms applied. The free refill coupon is automatically credited to your account after the successful delivery of your 9th, 19th, and 29th orders.
        </p>
      </div>
    </section>
  );
};

export default Loyalty;