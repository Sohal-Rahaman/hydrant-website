import React, { useState, useEffect } from 'react';
import appIcon from '../assets/image/icon.png';

const CTA = () => {
  const [userOS, setUserOS] = useState('unknown');

  useEffect(() => {
    // Detect user's operating system
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;
    
    if (/android/i.test(userAgent)) {
      setUserOS('android');
    } else if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
      setUserOS('ios');
    } else {
      setUserOS('desktop');
    }
  }, []);

  return (
    <section className="py-16 bg-gradient-to-r from-blue-600 to-cyan-600">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          <img src={appIcon} alt="Hydrant App" className="w-20 h-20 mx-auto mb-6 transform hover:scale-110 transition-transform duration-300" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 animate-fade-in-up">
            So what are you waiting for?
          </h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">
            Stay hydrated with Hydrant 2.O. Download our app and experience premium water delivery.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          {userOS === 'android' && (
            <a 
              href="https://play.google.com/store/apps/details?id=com.sohal8.hydrant2o&pcampaignid=web_share" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-lg flex items-center justify-center transition duration-300 shadow-lg transform hover:scale-105 hover:shadow-xl"
            >
              <span>Get it on Google Play</span>
            </a>
          )}
          
          {userOS === 'ios' && (
            <a 
              href="https://apps.apple.com/in/app/hydrant-2-o/id6751184645" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-black hover:bg-gray-900 text-white font-bold py-4 px-8 rounded-lg flex items-center justify-center transition duration-300 shadow-lg transform hover:scale-105 hover:shadow-xl"
            >
              <span>Download on App Store</span>
            </a>
          )}
          
          {(userOS === 'desktop' || userOS === 'unknown') && (
            <>
              <a 
                href="https://play.google.com/store/apps/details?id=com.sohal8.hydrant2o&pcampaignid=web_share" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-lg flex items-center justify-center transition duration-300 shadow-lg transform hover:scale-105 hover:shadow-xl"
              >
                <span>Get it on Google Play</span>
              </a>
              <a 
                href="https://apps.apple.com/in/app/hydrant-2-o/id6751184645" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-black hover:bg-gray-900 text-white font-bold py-4 px-8 rounded-lg flex items-center justify-center transition duration-300 shadow-lg transform hover:scale-105 hover:shadow-xl"
              >
                <span>Download on App Store</span>
              </a>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default CTA;