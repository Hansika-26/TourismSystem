import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
            <div className="container mx-auto px-6 grid md:grid-cols-4 gap-12">
                <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-white">Travel<span className="text-blue-500">Ease</span></h3>
                    <p className="text-sm leading-relaxed">
                        Exploring the world one journey at a time. We provide premium travel experiences tailored to your dreams.
                    </p>
                    <div className="flex space-x-4">
                        <Facebook className="w-5 h-5 cursor-pointer hover:text-blue-500 transition-colors" />
                        <Instagram className="w-5 h-5 cursor-pointer hover:text-blue-500 transition-colors" />
                        <Twitter className="w-5 h-5 cursor-pointer hover:text-blue-500 transition-colors" />
                    </div>
                </div>

                <div>
                    <h4 className="text-lg font-semibold text-white mb-6">Quick Links</h4>
                    <ul className="space-y-3">
                        <li><a href="/" className="hover:text-blue-500 transition-colors">Home</a></li>
                        <li><a href="/about" className="hover:text-blue-500 transition-colors">About</a></li>
                        <li><a href="/services" className="hover:text-blue-500 transition-colors">Services</a></li>
                        <li><a href="#" className="hover:text-blue-500 transition-colors">Destinations</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-lg font-semibold text-white mb-6">Support</h4>
                    <ul className="space-y-3">
                        <li><a href="#" className="hover:text-blue-500 transition-colors">Help Center</a></li>
                        <li><a href="#" className="hover:text-blue-500 transition-colors">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-blue-500 transition-colors">Terms of Service</a></li>
                        <li><a href="#" className="hover:text-blue-500 transition-colors">FAQs</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-lg font-semibold text-white mb-6">Contact Us</h4>
                    <ul className="space-y-3">
                        <li className="flex items-center space-x-3">
                            <Phone className="w-5 h-5 text-blue-500" />
                            <span>+1 234 567 890</span>
                        </li>
                        <li className="flex items-center space-x-3">
                            <Mail className="w-5 h-5 text-blue-500" />
                            <span>info@travelease.com</span>
                        </li>
                        <li className="flex items-center space-x-3">
                            <MapPin className="w-5 h-5 text-blue-500" />
                            <span>123 Travel Lane, Adventure City</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="container mx-auto px-6 mt-16 pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
                &copy; {new Date().getFullYear()} TravelEase. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
