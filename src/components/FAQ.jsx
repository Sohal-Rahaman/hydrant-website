import React, { useState } from 'react';
import { motion } from 'framer-motion';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "Is Hydrant 2.O free?",
      answer: "Yes, Hydrant 2.O is a free water delivery service. You only pay for the water jars and delivery charges. The app itself is completely free to download and use."
    },
    {
      question: "What areas do you deliver to?",
      answer: "We currently serve specific pin codes in Kolkata including 700074 and 700030, as well as the Dum Dum area. We're continuously expanding our delivery network to reach more neighborhoods. Check the app for the most up-to-date delivery areas."
    },
    {
      question: "How long does delivery take?",
      answer: "We offer same-day delivery for orders placed before 10 PM. Most orders are delivered within 60 minutes. Delivery times may vary based on your location and order volume."
    },
    {
      question: "How much does water cost?",
      answer: "Our 20-litre water jar refill costs ₹37.00 with 0 delivery cost. There are no joining fees - it's completely free to sign up and start ordering."
    },
    {
      question: "How do you ensure water quality?",
      answer: "All our water undergoes RO + UV purification and is tested daily for quality assurance. Our jars are thoroughly sanitized before each refill."
    },
    {
      question: "Can I schedule recurring deliveries?",
      answer: "Yes, you can set up subscription plans for automatic recurring deliveries. Choose your preferred frequency (daily, weekly, bi-weekly, monthly) and never run out of water."
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50/30 to-cyan-50/30 backdrop-blur-sm">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to know about our service
          </p>
        </motion.div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/80 backdrop-blur-lg rounded-xl shadow-lg border border-white/50 overflow-hidden transition-all duration-300 hover:shadow-xl hover:bg-white/90"
            >
              <button
                className="flex justify-between items-center w-full p-6 text-left group"
                onClick={() => toggleFAQ(index)}
              >
                <span className="text-lg font-medium text-gray-900 group-hover:text-blue-600 transition-colors duration-300">{faq.question}</span>
                <motion.svg 
                  className={`w-5 h-5 text-gray-500 transition-transform duration-300`}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </motion.svg>
              </button>
              
              {openIndex === index && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="px-6 pb-6 text-gray-600"
                >
                  <p>{faq.answer}</p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-600 mb-6">
            Still have questions? Get in touch with our support team.
          </p>
          <motion.a 
            href="https://mail.google.com/mail/?view=cm&fs=1&to=support@hydrant.co.in" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300 transform hover:scale-105 hover:shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Support
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;