import React from 'react';
import productImage from '../assets/image/product.jpeg'; 
import qrCodeImage from '/assets/qrcode_hydrant.co.in (1).png'; 

const Hero = () => {
  return (
    <section className="relative w-full pb-20 pt-4 md:pt-10 overflow-hidden">
      
      {/* --- BACKGROUND LAYER --- */}
      <div className="absolute inset-0 z-0">
        <img 
          src={productImage} 
          alt="Background" 
          className="w-full h-full object-cover filter blur-md scale-110 opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/80 to-blue-50/90"></div>
      </div>

      {/* --- CONTENT LAYER --- */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12">
          
          {/* Main Text Content */}
          <div className="w-full lg:w-2/3 text-center lg:text-left">
            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-2 tracking-tight leading-tight mt-0">
              Hydrant 2.O
            </h1>
            
            <p className="text-2xl md:text-3xl text-blue-700 font-bold mb-6 mt-0">
              Kolkata's Best Water Delivery App
            </p>
            
            <p className="text-lg text-gray-700 mb-6 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
              Order <span className="font-extrabold text-gray-900">20L Purified Water Jars</span> at a fixed price of <span className="inline-block bg-green-100 text-green-800 px-2 rounded-md font-bold text-xl border border-green-200">₹37</span> with <span className="font-bold text-gray-900">Free Doorstep Delivery</span>.
            </p>

            {/* --- 🎁 SPECIAL 60L FREE OFFER BADGE --- */}
            <div className="inline-block mb-4 relative group">
              <div className="absolute inset-0 bg-yellow-400 rounded-lg blur opacity-40 animate-pulse"></div>
              <div className="relative bg-gradient-to-r from-yellow-50 to-orange-50 border-l-4 border-orange-500 rounded-r-lg p-2 shadow-sm text-left max-w-md mx-auto lg:mx-0">
                <div className="flex items-center">
                  <span className="text-4xl mr-3">🎁</span>
                  <div>
                    <h3 className="text-xl font-black text-orange-600 uppercase italic tracking-wider">
                      GRAB 60L WATER FREE!
                    </h3>
                    <p className="text-sm text-gray-800 font-semibold">
                      Unlock 3 Free Refills (10th, 20th & 30th Orders)
                    </p>
                    <p className="text-xs text-orange-700 mt-1 font-bold animate-bounce inline-block">
                      Limited Time Offer • Download Now 👇
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* --- FIXED SIZE BUTTONS SECTION (Final Adjustment) --- */}
            <div className="flex flex-row justify-center lg:justify-start items-center gap-6 mb-4">
              
              {/* Google Play Button Container (Increased width to compensate for internal padding) */}
              <a 
                href="https://play.google.com/store/apps/details?id=com.sohal8.hydrant2o&pcampaignid=web_share" 
                target="_blank" 
                rel="noopener noreferrer" 
                // Increased size by 5x
                className="inline-block h-80 w-220 transition duration-300 transform hover:scale-105"
              >
                <img 
                  src="/assets/playstore.png" 
                  alt="Get it on Google Play" 
                  className="w-full h-full object-contain" 
                />
              </a>
              
              {/* App Store Button Container (Kept at w-44) */}
              <a 
                href="https://apps.apple.com/in/app/hydrant-2-o/id6751184645" 
                target="_blank" 
                rel="noopener noreferrer" 
                // Increased size to maintain balance
                className="inline-block h-50 w-80 transition duration-300 transform hover:scale-105"
              >
                <img 
                  src="/assets/appstore.png" 
                  alt="Download on App Store" 
                  className="w-full h-full object-contain" 
                />
              </a>
            </div>

            {/* --- QUICK STATS --- */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 text-sm font-semibold text-gray-600">
               <span className="flex items-center px-3 py-1 bg-white/50 rounded-full border border-gray-200 backdrop-blur-sm">
                 <svg className="w-4 h-4 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                 BPA Free Jars
               </span>
               <span className="flex items-center px-3 py-1 bg-white/50 rounded-full border border-gray-200 backdrop-blur-sm">
                 <svg className="w-4 h-4 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                 Same Day Delivery
               </span>
               <span className="flex items-center px-3 py-1 bg-white/50 rounded-full border border-gray-200 backdrop-blur-sm">
                 <svg className="w-4 h-4 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                 Zero Delivery Fees
               </span>
            </div>
          </div>

          {/* Desktop Scanner */}
          <div className="hidden lg:block lg:w-1/3">
             <div className="bg-white/80 backdrop-blur p-4 rounded-xl shadow-lg border border-white max-w-xs mx-auto transform rotate-2 hover:rotate-0 transition duration-300">
                <img src={qrCodeImage} alt="Scan to Download" className="w-32 h-32 mx-auto rounded-lg mb-2" />
                <p className="text-center text-xs font-bold text-gray-800">SCAN TO DOWNLOAD</p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;