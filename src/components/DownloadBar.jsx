import React, { useEffect, useState } from 'react';
import appIcon from '../assets/image/icon.png';

const DownloadBar = () => {
  const [userOS, setUserOS] = useState('unknown');
  const [showOptions, setShowOptions] = useState(false);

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

  const handleDownloadClick = () => {
    // Updated with correct app store links
    const playUrl = 'https://play.google.com/store/apps/details?id=com.sohal8.hydrant2o&pcampaignid=web_share';
    const iosUrl = 'https://apps.apple.com/in/app/hydrant-2-o/id6751184645';
    
    // For desktop or when user wants to choose, show options
    if (userOS === 'desktop' || showOptions) {
      setShowOptions(true);
    } else {
      // For mobile devices, go directly to the appropriate store
      switch (userOS) {
        case 'android':
          window.open(playUrl, '_blank');
          break;
        case 'ios':
          window.open(iosUrl, '_blank');
          break;
        default:
          // Show options for unknown OS
          setShowOptions(true);
          break;
      }
    }
  };

  const handleStoreSelect = (store) => {
    const playUrl = 'https://play.google.com/store/apps/details?id=com.sohal8.hydrant2o&pcampaignid=web_share';
    const iosUrl = 'https://apps.apple.com/in/app/hydrant-2-o/id6751184645';
    
    if (store === 'play') {
      window.open(playUrl, '_blank');
    } else if (store === 'ios') {
      window.open(iosUrl, '_blank');
    }
    
    // Hide options after selection
    setShowOptions(false);
  };

  const closeOptions = () => {
    setShowOptions(false);
  };

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 md:left-auto md:right-4 md:bottom-4 md:w-80 z-50">
        <div className="bg-white rounded-t-xl md:rounded-xl shadow-lg p-4 flex items-center justify-between">
          <div className="flex items-center">
            <img src={appIcon} alt="Hydrant App" className="w-12 h-12 mr-3" />
            <div>
              <div className="font-bold text-gray-900">Download Now</div>
              <div className="text-xs text-gray-500">Get Hydrant 2.O — order water in seconds</div>
            </div>
          </div>
          <button 
            onClick={handleDownloadClick}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300"
          >
            Get App
          </button>
        </div>
      </div>

      {/* Options Modal */}
      {showOptions && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-gray-900">Download Hydrant 2.O</h3>
                <button 
                  onClick={closeOptions}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <p className="text-gray-600 mb-6">Choose your platform to download the app</p>
              
              <div className="space-y-4">
                <button
                  onClick={() => handleStoreSelect('play')}
                  className="w-full flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
                >
                  <img 
                    src="/assets/playstore.png" 
                    alt="Get it on Google Play" 
                    className="h-32 w-64 object-contain" // Increased size by 2x
                  />
                </button>
                
                <button
                  onClick={() => handleStoreSelect('ios')}
                  className="w-full flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
                >
                  <img 
                    src="/assets/appstore.png" 
                    alt="Download on App Store" 
                    className="h-16 w-44 object-contain" // Kept original size
                  />
                </button>
              </div>
              
              <div className="mt-6 text-center">
                <button
                  onClick={closeOptions}
                  className="text-gray-500 hover:text-gray-700 font-medium"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DownloadBar;