import React from 'react';
import { motion } from 'framer-motion';
const heroImg = 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1000&auto=format&fit=crop';
const beachImg = 'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?q=80&w=1000&auto=format&fit=crop';
import { Target, Eye, Users } from 'lucide-react';

const About = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="pt-20"
        >
            {/* Page Header */}
            <section className="relative py-24 bg-slate-900 overflow-hidden">
                <div className="absolute inset-0 opacity-40">
                    <img src={heroImg} alt="About Us" className="w-full h-full object-cover" />
                </div>
                <div className="container mx-auto px-6 relative z-10 text-center text-white">
                    <motion.h1
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="text-5xl font-bold mb-4"
                    >
                        About TravelEase
                    </motion.h1>
                    <p className="text-xl opacity-80 max-w-2xl mx-auto">
                        Your trusted partner for creating unforgettable memories across the globe.
                    </p>
                </div>
            </section>

            {/* Introduction */}
            <section className="py-24">
                <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
                    <div className="md:w-1/2 order-2 md:order-1">
                        <motion.div
                            initial={{ x: -50, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            className="rounded-3xl overflow-hidden shadow-2xl h-[400px]"
                        >
                            <img src={beachImg} alt="Our Journey" className="w-full h-full object-cover" />
                        </motion.div>
                    </div>
                    <div className="md:w-1/2 order-1 md:order-2">
                        <h2 className="text-3xl font-bold mb-6">Redefining the Way You Travel</h2>
                        <p className="text-slate-600 mb-6 leading-relaxed">
                            Founded in 2010, TravelEase began with a simple mission: to make world-class travel accessible to everyone. We believe that traveling is not just about visiting new places, but about discovering new perspectives and creating stories that last a lifetime.
                        </p>
                        <p className="text-slate-600 mb-8 leading-relaxed">
                            Our team of experts works tirelessly to curate the best experiences, ensuring every detail of your journey is perfect. From luxury escapes to off-the-beaten-path adventures, we handle it all.
                        </p>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="p-4 bg-blue-50 rounded-xl">
                                <div className="text-3xl font-bold text-blue-600">13+</div>
                                <div className="text-sm font-medium text-slate-500">Years Experience</div>
                            </div>
                            <div className="p-4 bg-blue-50 rounded-xl">
                                <div className="text-3xl font-bold text-blue-600">500+</div>
                                <div className="text-sm font-medium text-slate-500">Destinations</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-24 bg-slate-50">
                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-3 gap-12">
                        <motion.div
                            whileHover={{ y: -10 }}
                            className="bg-white p-10 rounded-2xl shadow-lg text-center"
                        >
                            <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center text-blue-600 mx-auto mb-6">
                                <Target className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                            <p className="text-slate-600">To inspire and empower travelers to explore the world with confidence and curiosity through personalized experiences.</p>
                        </motion.div>

                        <motion.div
                            whileHover={{ y: -10 }}
                            className="bg-white p-10 rounded-2xl shadow-lg text-center"
                        >
                            <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center text-blue-600 mx-auto mb-6">
                                <Eye className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                            <p className="text-slate-600">To be the world's most loved travel companion, recognized for innovation, sustainability, and exceptional service.</p>
                        </motion.div>

                        <motion.div
                            whileHover={{ y: -10 }}
                            className="bg-white p-10 rounded-2xl shadow-lg text-center"
                        >
                            <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center text-blue-600 mx-auto mb-6">
                                <Users className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Our Community</h3>
                            <p className="text-slate-600">Building a global network of explorers who value cultural exchange and sustainable tourism practices.</p>
                        </motion.div>
                    </div>
                </div>
            </section>
        </motion.div>
    );
};

export default About;
