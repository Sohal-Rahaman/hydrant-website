import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const Privacy = () => {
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
          
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
          <p className="text-gray-600 mb-8">Last updated: {new Date().toLocaleDateString()}</p>
          
          <div className="prose max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">HYDRANT 2.O Privacy Policy</h2>
            
            <p className="text-gray-700 mb-6">
              At Hydrant 2.O, we are committed to protecting your privacy and ensuring the security of your personal information. 
              This Privacy Policy explains how we collect, use, and safeguard your data.
            </p>
            
            <h3 className="text-xl font-bold text-gray-900 mt-8 mb-3">1. Information We Collect</h3>
            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
              <li><strong>Personal Information:</strong> Name, phone number, email address, and delivery address</li>
              <li><strong>Order Information:</strong> Order history, preferences, and delivery instructions</li>
              <li><strong>Device Information:</strong> IP address, browser type, and device identifiers</li>
              <li><strong>Usage Data:</strong> App usage patterns and interaction with our services</li>
            </ul>
            
            <h3 className="text-xl font-bold text-gray-900 mt-8 mb-3">2. How We Use Your Information</h3>
            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
              <li>To process and fulfill your water delivery orders</li>
              <li>To communicate with you about your orders and services</li>
              <li>To improve our app functionality and user experience</li>
              <li>To ensure efficient route planning and delivery optimization</li>
              <li>To detect and prevent fraudulent activities</li>
            </ul>
            
            <h3 className="text-xl font-bold text-gray-900 mt-8 mb-3">3. Data Protection</h3>
            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
              <li>All data is encrypted using industry-standard security protocols</li>
              <li>We implement strict access controls to limit data access to authorized personnel only</li>
              <li>Regular security audits are conducted to ensure data protection</li>
              <li>Payment information is processed through secure payment gateways</li>
            </ul>
            
            <h3 className="text-xl font-bold text-gray-900 mt-8 mb-3">4. Data Sharing</h3>
            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
              <li>We do not sell, trade, or rent your personal information to third parties</li>
              <li>Data may be shared with delivery partners solely for order fulfillment</li>
              <li>Information may be disclosed if required by law or legal process</li>
              <li>In case of business transfers, your information may be transferred to the acquiring entity</li>
            </ul>
            
            <h3 className="text-xl font-bold text-gray-900 mt-8 mb-3">5. Your Rights</h3>
            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
              <li>You have the right to access, update, or delete your personal information</li>
              <li>You can opt-out of marketing communications at any time</li>
              <li>You may request a copy of your data in a portable format</li>
              <li>You can withdraw your consent for data processing where applicable</li>
            </ul>
            
            <h3 className="text-xl font-bold text-gray-900 mt-8 mb-3">6. Data Retention</h3>
            <p className="text-gray-700 mb-6">
              We retain your personal information only for as long as necessary to fulfill the purposes outlined 
              in this policy, unless a longer retention period is required or permitted by law.
            </p>
            
            <h3 className="text-xl font-bold text-gray-900 mt-8 mb-3">7. Children's Privacy</h3>
            <p className="text-gray-700 mb-6">
              Our services are not directed to individuals under the age of 18. We do not knowingly collect 
              personal information from children under 18 years of age.
            </p>
            
            <h3 className="text-xl font-bold text-gray-900 mt-8 mb-3">8. Changes to This Policy</h3>
            <p className="text-gray-700 mb-6">
              We may update this Privacy Policy from time to time. We will notify you of any changes by 
              posting the new policy on this page and updating the "Last updated" date.
            </p>
            
            <h3 className="text-xl font-bold text-gray-900 mt-8 mb-3">9. Contact Us</h3>
            <p className="text-gray-700 mb-6">
              If you have any questions about this Privacy Policy, please contact us at:
              <br />
              Email: <a href="mailto:support@hydrant.co.in" className="text-blue-600 hover:text-blue-800">support@hydrant.co.in</a>
              <br />
              Phone: 03369028255
            </p>
            
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mt-8">
              <p className="text-gray-700">
                <strong>Compliance:</strong> Hydrant 2.O complies with the Information Technology Act, 2000 and the 
                Consumer Protection (E‑Commerce) Rules, 2020.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy;