import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const FAQPage = () => {
  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <Link to="/" className="inline-block mb-6 text-blue-600 hover:text-blue-800 transition-colors">
            &larr; Back to Home
          </Link>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Frequently Asked Questions</h1>
          
          <div className="space-y-6">
            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Is Hydrant 2.O free?</h3>
              <p className="text-gray-700">
                Yes, Hydrant 2.O is a free water delivery service. You only pay for the water jars and delivery charges. 
                The app itself is completely free to download and use.
              </p>
            </div>
            
            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">What areas do you deliver to?</h3>
              <p className="text-gray-700">
                We currently serve specific pin codes in Kolkata including 700074 and 700030, as well as the Dum Dum area. 
                We're continuously expanding our delivery network to reach more neighborhoods. Check the app for the most 
                up-to-date delivery areas.
              </p>
            </div>
            
            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">How long does delivery take?</h3>
              <p className="text-gray-700">
                We offer same-day delivery for orders placed before 10 PM. Most orders are delivered within 60 minutes. 
                Delivery times may vary based on your location and order volume.
              </p>
            </div>
            
            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">How much does water cost?</h3>
              <p className="text-gray-700">
                Our 20-litre water jar refill costs ₹37.00 with 0 delivery cost. There are no joining fees - it's 
                completely free to sign up and start ordering.
              </p>
            </div>
            
            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">How do you ensure water quality?</h3>
              <p className="text-gray-700">
                All our water undergoes RO + UV purification and is tested daily for quality assurance. Our jars are 
                thoroughly sanitized before each refill.
              </p>
            </div>
            
            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Can I schedule recurring deliveries?</h3>
              <p className="text-gray-700">
                Yes, you can set up subscription plans for automatic recurring deliveries. Choose your preferred frequency 
                (daily, weekly, bi-weekly, monthly) and never run out of water.
              </p>
            </div>
            
            <div className="pt-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Still have questions?</h3>
              <p className="text-gray-700 mb-4">
                If you didn't find the answer to your question, please get in touch with our support team.
              </p>
              <a 
                href="https://mail.google.com/mail/?view=cm&fs=1&to=support@hydrant.co.in" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300"
              >
                Contact Support
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQPage;