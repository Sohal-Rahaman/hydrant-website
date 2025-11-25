import React from 'react';

const Features = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- Header Section: Focus on Product & Price --- */}
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold tracking-wide uppercase text-sm">
            Why Choose Hydrant 2.O?
          </span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-gray-900">
            Pure Water. <span className="text-blue-600">Honest Price.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
            We don't just deliver water; we deliver health. Enjoy premium quality water at a flat rate, delivered to your door with zero hidden charges.
          </p>
        </div>

        {/* --- Feature Cards: Visual & Specific --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Card 1: Pricing */}
          <div className="bg-blue-50 rounded-2xl p-6 text-center transition duration-300 hover:-translate-y-2 hover:shadow-xl border border-blue-100">
            <div className="w-14 h-14 mx-auto bg-blue-600 rounded-full flex items-center justify-center mb-4 shadow-lg text-white text-2xl font-bold">
              ₹
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Fixed Rate ₹37</h3>
            <p className="text-gray-600">
              No surge pricing. No delivery fees. Get 20L jars for just ₹37 flat. Best price guaranteed.
            </p>
          </div>

          {/* Card 2: Health/Safety */}
          <div className="bg-green-50 rounded-2xl p-6 text-center transition duration-300 hover:-translate-y-2 hover:shadow-xl border border-green-100">
            <div className="w-14 h-14 mx-auto bg-green-600 rounded-full flex items-center justify-center mb-4 shadow-lg text-white">
               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">BPA-Free Jars</h3>
            <p className="text-gray-600">
              Your health comes first. We use high-quality, food-grade BPA-free jars to ensure water stays safe.
            </p>
          </div>

          {/* Card 3: Hygiene */}
          <div className="bg-cyan-50 rounded-2xl p-6 text-center transition duration-300 hover:-translate-y-2 hover:shadow-xl border border-cyan-100">
            <div className="w-14 h-14 mx-auto bg-cyan-600 rounded-full flex items-center justify-center mb-4 shadow-lg text-white">
               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">100% Hygienic</h3>
            <p className="text-gray-600">
              7-step purification process. Jars are mechanically washed and sealed to maintain absolute purity.
            </p>
          </div>

          {/* Card 4: Delivery */}
          <div className="bg-purple-50 rounded-2xl p-6 text-center transition duration-300 hover:-translate-y-2 hover:shadow-xl border border-purple-100">
             <div className="w-14 h-14 mx-auto bg-purple-600 rounded-full flex items-center justify-center mb-4 shadow-lg text-white">
               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Fast Delivery</h3>
            <p className="text-gray-600">
              Running low? Order on the app and get same-day doorstep delivery. No lifting, no hassle.
            </p>
          </div>

        </div>

        {/* --- Optional: Extra Trust Badge Strip --- */}
        <div className="mt-16 border-t border-gray-100 pt-10">
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-70 grayscale hover:grayscale-0 transition duration-500">
               {/* You can add text or simple icons here for 'ISO Certified', 'FSSAI Registered', etc. if you have them */}
               <div className="flex items-center space-x-2">
                  <span className="font-bold text-gray-500">✅ FSSAI Registered</span>
               </div>
               <div className="flex items-center space-x-2">
                  <span className="font-bold text-gray-500">✅ UV + RO Purified</span>
               </div>
               <div className="flex items-center space-x-2">
                  <span className="font-bold text-gray-500">✅ Contactless Delivery</span>
               </div>
            </div>
        </div>

      </div>
    </section>
  );
};

export default Features;