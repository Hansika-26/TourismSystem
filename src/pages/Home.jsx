import React from 'react';
import { motion } from 'framer-motion';
// Placeholder images because local assets were lost during directory sync and quota is exhausted
const heroImg = 'https://images.unsplash.com/photo-1506929113675-8ef65773663a?q=80&w=2000&auto=format&fit=crop';
const beachImg = 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1000&auto=format&fit=crop';
const mountainImg = 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1000&auto=format&fit=crop';
const cityImg = 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=1000&auto=format&fit=crop';
import { Shield, Clock, Award, ArrowRight } from 'lucide-react';

const destinations = [
    { id: 1, title: 'Tropical Paradise', img: beachImg, price: '$499', desc: 'Explore the serene beaches and crystal clear waters.' },
    { id: 2, title: 'Mountain Escape', img: mountainImg, price: '$650', desc: 'Breath-taking views and adventurous trails await you.' },
    { id: 3, title: 'Urban Discovery', img: cityImg, price: '$800', desc: 'Experience the vibrant nightlife and culture of the city.' },
];

const Home = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src={heroImg}
                        alt="Hero Background"
                        className="w-full h-full object-cover scale-105"
                    />
                    <div className="absolute inset-0 bg-black/40" />
                </div>

                <div className="container mx-auto px-6 relative z-10 text-center text-white">
                    <motion.h1
                        initial={{ y: 50, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl font-bold mb-6"
                    >
                        Explore the World with Us
                    </motion.h1>
                    <motion.p
                        initial={{ y: 50, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto"
                    >
                        Discover breathtaking destinations, unique experiences, and unforgettable memories.
                    </motion.p>
                    <motion.button
                        initial={{ y: 50, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="btn-primary flex items-center space-x-2 mx-auto"
                    >
                        <span>Start Your Journey</span>
                        <ArrowRight className="w-5 h-5" />
                    </motion.button>
                </div>
            </section>

            {/* Popular Destinations */}
            <section className="py-24 bg-slate-50">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4">Popular Destinations</h2>
                        <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full" />
                    </div>

                    <div className="grid md:grid-cols-3 gap-10">
                        {destinations.map((dest, index) => (
                            <motion.div
                                key={dest.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="bg-white rounded-2xl overflow-hidden shadow-lg card-hover"
                            >
                                <div className="h-64 relative overflow-hidden">
                                    <img src={dest.img} alt={dest.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full font-bold text-blue-600 shadow">
                                        {dest.price}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold mb-2">{dest.title}</h3>
                                    <p className="text-slate-600 mb-4">{dest.desc}</p>
                                    <button className="text-blue-600 font-semibold flex items-center space-x-2 hover:underline">
                                        <span>Explore</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-24">
                <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
                    <div className="md:w-1/2">
                        <h2 className="text-4xl font-bold mb-8">Why Choose <span className="text-blue-600">TravelEase?</span></h2>
                        <div className="space-y-8">
                            <div className="flex items-start space-x-4">
                                <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
                                    <Shield className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold mb-2">Safe & Secure</h4>
                                    <p className="text-slate-600">Your safety is our priority. We partner only with verified hotels and services.</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-4">
                                <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
                                    <Award className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold mb-2">Best Quality</h4>
                                    <p className="text-slate-600">Award-winning services and premium travel guides for every destination.</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-4">
                                <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
                                    <Clock className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold mb-2">24/7 Support</h4>
                                    <p className="text-slate-600">Our dedicated support team is always available to assist you on your journey.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="md:w-1/2 relative">
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 1 }}
                            className="rounded-3xl overflow-hidden shadow-2xl"
                        >
                            <img src={mountainImg} alt="Adventure" className="w-full h-full object-cover" />
                        </motion.div>
                        <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-blue-50 hidden md:block">
                            <div className="text-3xl font-bold text-blue-600">10k+</div>
                            <div className="text-slate-500 font-medium">Happy Travelers</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-blue-600">
                <div className="container mx-auto px-6 text-center text-white">
                    <h2 className="text-4xl font-bold mb-8">Ready to Start Your Next Adventure?</h2>
                    <p className="text-xl mb-12 opacity-90 max-w-2xl mx-auto">
                        Book your journey today and get exclusive discounts on international flights and stays.
                    </p>
                    <button className="bg-white text-blue-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-slate-50 transition-colors shadow-xl">
                        Book Now
                    </button>
                </div>
            </section>
        </motion.div>
    );
};

export default Home;
