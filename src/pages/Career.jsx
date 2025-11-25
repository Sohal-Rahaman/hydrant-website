import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const Career = () => {
  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  const techPositions = [
    {
      title: "Frontend Developer",
      description: "Create beautiful, responsive user interfaces using React, Tailwind CSS, and modern web technologies. Work on our customer-facing applications and internal tools.",
      requirements: ["Proficiency in React, JavaScript, HTML, CSS", "Experience with modern build tools like Vite", "Understanding of responsive design principles"]
    },
    {
      title: "Backend Developer",
      description: "Build and maintain our server-side applications, APIs, and microservices. Work with Node.js, Express, and cloud infrastructure.",
      requirements: ["Proficiency in Node.js and Express", "Experience with RESTful API design", "Knowledge of database design and optimization"]
    },
    {
      title: "Full Stack Developer",
      description: "Work on both frontend and backend systems, bridging the gap between user experience and server logic. Ideal for developers who enjoy variety.",
      requirements: ["Experience in both frontend and backend technologies", "Understanding of full application lifecycle", "Problem-solving and debugging skills"]
    },
    {
      title: "Database Management Specialist",
      description: "Manage our data infrastructure, optimize queries, and ensure data security and integrity across all our systems.",
      requirements: ["Experience with SQL and NoSQL databases", "Knowledge of database optimization techniques", "Understanding of data security best practices"]
    },
    {
      title: "Business Development Manager",
      description: "Drive growth through strategic partnerships, market analysis, and customer relationship management. Work closely with our leadership team.",
      requirements: ["Experience in business development or sales", "Strong communication and negotiation skills", "Market analysis and strategy planning abilities"]
    }
  ];

  const nonTechPositions = [
    {
      title: "Delivery Partner",
      description: "Be the face of our brand to our customers. Deliver clean, safe water while providing exceptional customer service.",
      requirements: ["Valid driving license and vehicle", "Customer service orientation", "Reliability and punctuality"]
    },
    {
      title: "Operations Manager",
      description: "Oversee daily operations, manage delivery schedules, and ensure smooth workflow across all departments.",
      requirements: ["Experience in operations management", "Strong organizational skills", "Ability to manage teams and workflows"]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <Link to="/" className="inline-block mb-6 text-blue-600 hover:text-blue-800 transition-colors">
            &larr; Back to Home
          </Link>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Join Our Team</h1>
          <p className="text-gray-600 mb-8">Be part of a company that's redefining water delivery in India</p>
          
          <div className="prose max-w-none">
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-500 p-6 rounded-lg mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About Hydrant 2.O</h2>
              <p className="text-gray-700 mb-4">
                At Hydrant 2.O, we're not just delivering water - we're solving a fundamental need for clean, 
                safe drinking water in urban India. Our team is passionate about technology, sustainability, 
                and customer service.
              </p>
              <p className="text-gray-700 mb-4">
                We believe in creating a positive impact on both our customers and the environment. Our 
                commitment to innovation means we're always looking for talented individuals who share our 
                vision and want to be part of something meaningful.
              </p>
              <p className="text-gray-700">
                Whether you're tech-savvy or prefer hands-on operational work, we have opportunities for you 
                to grow and contribute to our mission.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-6">Tech Positions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {techPositions.map((position, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <h3 className="text-xl font-bold text-blue-600 mb-3">{position.title}</h3>
                  <p className="text-gray-700 mb-4">{position.description}</p>
                  <div className="mt-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Requirements:</h4>
                    <ul className="list-disc pl-5 text-gray-700 space-y-1">
                      {position.requirements.map((req, reqIndex) => (
                        <li key={reqIndex}>{req}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-6">Non-Tech Positions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {nonTechPositions.map((position, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <h3 className="text-xl font-bold text-cyan-600 mb-3">{position.title}</h3>
                  <p className="text-gray-700 mb-4">{position.description}</p>
                  <div className="mt-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Requirements:</h4>
                    <ul className="list-disc pl-5 text-gray-700 space-y-1">
                      {position.requirements.map((req, reqIndex) => (
                        <li key={reqIndex}>{req}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-8 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to Join Us?</h2>
              <p className="text-gray-700 mb-6">
                Send your resume and a brief introduction to our HR team. We're excited to hear from you!
              </p>
              <a 
                href="mailto:hr@hydrant.co.in" 
                className="inline-block bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300 transform hover:scale-105 hover:shadow-lg"
              >
                Get in Touch
              </a>
              <p className="text-gray-600 mt-4 text-sm">
                Email: <a href="mailto:hr@hydrant.co.in" className="text-blue-600 hover:text-blue-800">hr@hydrant.co.in</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;