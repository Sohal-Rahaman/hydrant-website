import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const Terms = () => {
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
          
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Terms and Conditions</h1>
          <p className="text-gray-600 mb-8">Last updated: {new Date().toLocaleDateString()}</p>
          
          <div className="prose max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">HYDRANT 2.O Terms of Service</h2>
            
            <p className="text-gray-700 mb-6">
              Welcome to Hydrant 2.O. These terms and conditions outline the rules and regulations for the use of Hydrant 2.O's website and services.
            </p>
            
            <h3 className="text-xl font-bold text-gray-900 mt-8 mb-3">1. Service Terms</h3>
            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
              <li>Orders must be placed before your water jar is completely empty to ensure uninterrupted supply</li>
              <li>Orders placed at least 2 hours before desired delivery time will be prioritized</li>
              <li>Delivery times are subject to order pressure, route optimization, and vehicle availability</li>
              <li>In case of vehicle problems or route issues, we will notify customers promptly</li>
            </ul>
            
            <h3 className="text-xl font-bold text-gray-900 mt-8 mb-3">2. Refund Policy</h3>
            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
              <li>If a water jar is broken or damaged upon delivery, a full refund will be provided</li>
              <li>To process a refund, customers must provide clear photographs and videos as evidence</li>
              <li>Refunds will be processed manually by our executives within 3-5 business days</li>
              <li>In case of payment failures, refunds will be automatically initiated within 7 business days</li>
            </ul>
            
            <h3 className="text-xl font-bold text-gray-900 mt-8 mb-3">3. Data Privacy</h3>
            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
              <li>We collect and use personal data solely for delivery purposes</li>
              <li>Your data is securely stored and protected using industry-standard encryption</li>
              <li>We do not share your personal information with third parties without your consent</li>
              <li>For payment processing, we comply with standard payment gateway rules and regulations</li>
            </ul>
            
            <h3 className="text-xl font-bold text-gray-900 mt-8 mb-3">4. Payment Terms</h3>
            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
              <li>All payments are processed through secure payment gateways</li>
              <li>Payment failures will be automatically refunded within 7 business days</li>
              <li>Cash on delivery may be available in select areas</li>
            </ul>
            
            <h3 className="text-xl font-bold text-gray-900 mt-8 mb-3">5. User Responsibilities</h3>
            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
              <li>Users must provide accurate delivery information and contact details</li>
              <li>Users are responsible for ensuring someone is available to receive deliveries</li>
              <li>Any changes to delivery information must be communicated at least 1 hour before scheduled delivery</li>
            </ul>
            
            <h3 className="text-xl font-bold text-gray-900 mt-8 mb-3">6. Service Limitations</h3>
            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
              <li>Our services are currently available only in select pin codes in Kolkata</li>
              <li>We reserve the right to modify delivery areas based on operational feasibility</li>
              <li>Force majeure events may affect delivery schedules</li>
            </ul>
            
            <h3 className="text-xl font-bold text-gray-900 mt-8 mb-3">7. Governing Law</h3>
            <p className="text-gray-700 mb-6">
              These terms shall be governed by and interpreted in accordance with the laws of India. 
              Any disputes arising from these terms shall be subject to the jurisdiction of Kolkata courts.
            </p>
            
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mt-8">
              <p className="text-gray-700">
                <strong>Note:</strong> Hydrant 2.O complies with the Information Technology Act, 2000 and the 
                Consumer Protection (E‑Commerce) Rules, 2020.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terms;