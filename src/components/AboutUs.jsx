import React, { useState, useEffect } from 'react';

const AboutUs = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Simple scroll detection for animations
        const handleScroll = () => {
            const section = document.getElementById('about');
            if (section) {
                const rect = section.getBoundingClientRect();
                const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;
                setIsVisible(isVisible);
            }
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Check on initial load
        
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section className="py-20 md:py-32 bg-gradient-to-br from-white to-blue-50" id="about">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* --- Section: Who We Are --- */}
                <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <div className="text-center mb-16">
                        <h2 className="text-base font-semibold text-blue-600 tracking-wide uppercase flex items-center justify-center gap-2">
                            <span className="animate-pulse">🔎</span> About Us
                        </h2>
                        <p className="mt-4 text-3xl font-extrabold text-gray-900 sm:text-4xl">
                            Redefining Water Delivery in India
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                        <div className={`transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
                            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition-all duration-300">
                                <p className="text-lg text-gray-700 leading-relaxed">
                                    At Hydrant 2.O, we are redefining water delivery in India with a tech-first approach. Our mission is to make clean drinking water accessible and hassle-free for everyone. With our web and mobile apps, you can manage orders, subscriptions, and deliveries with ease. We believe in transparency, punctuality, and customer-first service.
                                </p>
                                <div className="mt-6 flex flex-wrap gap-3">
                                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">Transparency</span>
                                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">Punctuality</span>
                                    <span className="px-3 py-1 bg-cyan-100 text-cyan-800 rounded-full text-sm font-medium">Technology</span>
                                    <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">Trust</span>
                                </div>
                            </div>
                        </div>
                        
                        {/* Founder Quotes with enhanced styling */}
                        <div className={`space-y-8 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
                            <blockquote className="p-6 bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-600 rounded-2xl shadow-lg transform transition duration-300 hover:scale-[1.02]">
                                <div className="flex items-start">
                                    <div className="flex-shrink-0 mr-4">
                                        <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">RS</div>
                                    </div>
                                    <div>
                                        <p className="text-lg italic text-gray-700">
                                            "When I started Hydrant, the goal was simple — to solve the everyday hassle of getting clean drinking water... It's a promise of reliability, speed, and convenience — powered by technology and driven by care. Every order you place is handled with attention and responsibility, because your trust means everything to us."
                                        </p>
                                        <footer className="mt-4 font-semibold text-blue-700">—  Founder, Team Hydrant </footer>
                                    </div>
                                </div>
                            </blockquote>
                            
                            <blockquote className="p-6 bg-gradient-to-r from-cyan-50 to-blue-50 border-l-4 border-cyan-600 rounded-2xl shadow-lg transform transition duration-300 hover:scale-[1.02]">
                                <div className="flex items-start">
                                    <div className="flex-shrink-0 mr-4">
                                        <div className="w-12 h-12 rounded-full bg-cyan-500 flex items-center justify-center text-white font-bold">PP</div>
                                    </div>
                                    <div>
                                        <p className="text-lg italic text-gray-700">
                                            "Hydrant 2.O was born out of a real need — we saw people struggling with irregular deliveries, unclear pricing, and no transparency. We knew there had to be a better way. So we built one... we're making water delivery smarter, simpler, and more rewarding. And we're just getting started."
                                        </p>
                                        <footer className="mt-4 font-semibold text-cyan-700">— Co-Founder, Team Hydrant </footer>
                                    </div>
                                </div>
                            </blockquote>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default AboutUs;