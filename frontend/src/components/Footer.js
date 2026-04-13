import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Recycle, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
    const location = useLocation();

    // Hide Footer when in dashboard layouts
    const isDashboard = ['/admin', '/producer', '/transporter', '/recycler'].some(path =>
        location.pathname.startsWith(path)
    );

    if (isDashboard) return null;

    return (
        <footer className="bg-gray-900 text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="space-y-6">
                        <Link to="/" className="flex items-center gap-2 group">
                            <Recycle className="h-8 w-8 text-eco-400 group-hover:rotate-180 transition-transform duration-500" />
                            <span className="text-2xl font-bold tracking-tight">EcoCycle</span>
                        </Link>
                        <p className="text-gray-400 leading-relaxed">
                            Pioneering the future of waste management through smart technology and sustainable integration. Let's make the planet greener together.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#!" className="p-2 bg-gray-800 rounded-full hover:bg-eco-600 transition-colors"><Facebook size={20} /></a>
                            <a href="#!" className="p-2 bg-gray-800 rounded-full hover:bg-eco-600 transition-colors"><Twitter size={20} /></a>
                            <a href="#!" className="p-2 bg-gray-800 rounded-full hover:bg-eco-600 transition-colors"><Instagram size={20} /></a>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-6 border-b border-eco-500 w-max pb-1">Quick Links</h3>
                        <ul className="space-y-4">
                            <li><Link to="/" className="text-gray-400 hover:text-eco-400 transition-colors">Home</Link></li>
                            <li><Link to="/about" className="text-gray-400 hover:text-eco-400 transition-colors">About Us</Link></li>
                            <li><Link to="/services" className="text-gray-400 hover:text-eco-400 transition-colors">Services</Link></li>
                            <li><Link to="/schedule-pickup" className="text-gray-400 hover:text-eco-400 transition-colors">Schedule Pickup</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-6 border-b border-eco-500 w-max pb-1">Our Services</h3>
                        <ul className="space-y-4 font-light text-gray-400">
                            <li>Corporate Waste Management</li>
                            <li>E-Waste Recycling</li>
                            <li>Organic Composting</li>
                            <li>Residential Collection</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-6 border-b border-eco-500 w-max pb-1">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-gray-400">
                                <MapPin className="text-eco-500 shrink-0 mt-1" size={18} />
                                <span>123 Green Avenue, Eco City,<br />Sustainable State, 45678</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-400">
                                <Phone className="text-eco-500 shrink-0" size={18} />
                                <span>+1 (234) 567-890</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-400">
                                <Mail className="text-eco-500 shrink-0" size={18} />
                                <span>contact@ecocycle.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} EcoCycle - Waste Recycling Integration Platform. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
