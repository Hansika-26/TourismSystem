import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, Plane } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Services', path: '/services' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass-nav py-4' : 'bg-transparent py-6'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                <Link to="/" className="flex items-center space-x-2 group">
                    <Plane className={`w-8 h-8 transition-colors ${scrolled ? 'text-blue-600' : 'text-white'}`} />
                    <span className={`text-2xl font-bold transition-colors ${scrolled ? 'text-slate-800' : 'text-white'}`}>
                        Travel<span className="text-blue-500">Ease</span>
                    </span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`font-medium transition-all hover:text-blue-500 ${location.pathname === link.path
                                ? 'text-blue-500 underline underline-offset-8'
                                : (scrolled ? 'text-slate-600' : 'text-white')
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <button className="btn-primary">Book Now</button>
                </div>

                {/* Mobile menu button */}
                <div className="md:hidden">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className={`${scrolled ? 'text-slate-800' : 'text-white'}`}
                    >
                        {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:hidden bg-white shadow-xl absolute top-full left-0 w-full p-6 space-y-4"
                >
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            onClick={() => setIsOpen(false)}
                            className={`block text-lg font-medium ${location.pathname === link.path ? 'text-blue-600' : 'text-slate-600'
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <button className="w-full btn-primary">Book Now</button>
                </motion.div>
            )}
        </nav>
    );
};

export default Navbar;
