import React from 'react';
import { motion } from 'framer-motion';
const service1Img = 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=800&auto=format&fit=crop';
const service2Img = 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=800&auto=format&fit=crop';
const service3Img = 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=800&auto=format&fit=crop';
import { Package, Hotel, Car, Globe, Compass } from 'lucide-react';

const services = [
    {
        id: 1,
        title: 'Tour Packages',
        desc: 'Customized international and domestic tour packages for families, couples, and solos.',
        img: service1Img,
        icon: <Package className="w-6 h-6" />
    },
    {
        id: 2,
        title: 'Hotel Booking',
        desc: 'Partnerships with the worlds finest hotels to provide you with exclusive rates and luxury stays.',
        img: service2Img,
        icon: <Hotel className="w-6 h-6" />
    },
    {
        id: 3,
        title: 'Transport Services',
        desc: 'Reliable airport transfers, private car rentals, and luxury transport solutions.',
        img: service3Img,
        icon: <Car className="w-6 h-6" />
    },
    {
        id: 4,
        title: 'Travel Guides',
        desc: 'Expert local guides who bring history and culture to life during your explorations.',
        img: service1Img,
        icon: <Compass className="w-6 h-6" />
    },
    {
        id: 5,
        title: 'Custom Tours',
        desc: 'Tell us your dream destination, and we will build a personalized itinerary just for you.',
        img: service2Img,
        icon: <Globe className="w-6 h-6" />
    }
];

const Services = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="pt-20 pb-24"
        >
            {/* Header */}
            <section className="bg-slate-50 py-20 text-center">
                <div className="container mx-auto px-6">
                    <motion.h1
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="text-5xl font-bold mb-6"
                    >
                        Our Premium Services
                    </motion.h1>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                        We provide a comprehensive range of travel services to ensure your journey is comfortable, safe, and truly extraordinary.
                    </p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="container mx-auto px-6 mt-20">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.03 }}
                            className="bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 group"
                        >
                            <div className="h-56 overflow-hidden">
                                <img src={service.img} alt={service.title} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                            </div>
                            <div className="p-8">
                                <div className="bg-blue-600 text-white w-12 h-12 rounded-xl flex items-center justify-center mb-6 shadow-blue-200 shadow-lg">
                                    {service.icon}
                                </div>
                                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                                <p className="text-slate-600 mb-6 leading-relaxed">
                                    {service.desc}
                                </p>
                                <button className="text-blue-600 font-bold hover:text-blue-700 transition-colors uppercase tracking-wider text-sm">
                                    Learn More
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Testimonal or Stat */}
            <section className="container mx-auto px-6 mt-32 text-center">
                <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden">
                    <div className="relative z-10 max-w-4xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold mb-10 italic">
                            "TravelEase made my dream vacation a reality. Their attention to detail and personal touch is what sets them apart."
                        </h2>
                        <div className="flex items-center justify-center space-x-4">
                            <div className="w-16 h-16 rounded-full bg-blue-500 flex items-center justify-center text-2xl font-bold">S</div>
                            <div className="text-left">
                                <div className="font-bold text-xl">Sarah Johnson</div>
                                <div className="text-blue-400">Luxury Explorer</div>
                            </div>
                        </div>
                    </div>
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl -ml-32 -mb-32"></div>
                </div>
            </section>
        </motion.div>
    );
};

export default Services;
