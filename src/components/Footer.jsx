import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-brand-900 text-brand-100 pt-16 pb-8">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

                    {/* Brand Info */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-white mb-4">Organico</h3>
                        <p className="text-brand-200 leading-relaxed">
                            Bringing the purest essence of nature directly to your home. 100% Organic, Ethically Sourced, and Premium Quality.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-brand-800 flex items-center justify-center hover:bg-brand-700 transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-brand-800 flex items-center justify-center hover:bg-brand-700 transition-colors">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-brand-800 flex items-center justify-center hover:bg-brand-700 transition-colors">
                                <Twitter size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
                            <li><Link to="/products" className="hover:text-white transition-colors">All Products</Link></li>
                            <li><Link to="/best-sellers" className="hover:text-white transition-colors">Best Sellers</Link></li>
                            <li><Link to="/combos" className="hover:text-white transition-colors">Special Combos</Link></li>
                            <li><Link to="/track-order" className="hover:text-white transition-colors">Track Order</Link></li>
                            <li><Link to="/offers" className="hover:text-white transition-colors">Offers</Link></li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-6">Categories</h4>
                        <ul className="space-y-3">
                            <li><Link to="/products?category=rice" className="hover:text-white transition-colors">Rice & Grains</Link></li>
                            <li><Link to="/products?category=millets" className="hover:text-white transition-colors">Millets</Link></li>
                            <li><Link to="/products?category=oils" className="hover:text-white transition-colors">Cold Pressed Oils</Link></li>
                            <li><Link to="/products?category=honey" className="hover:text-white transition-colors">Raw Honey</Link></li>
                            <li><Link to="/products?category=spices" className="hover:text-white transition-colors">Spices</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-6">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="text-brand-500 shrink-0 mt-1" size={20} />
                                <span>123 Organic Farms Rd,<br />Green Valley, CA 90210</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="text-brand-500 shrink-0" size={20} />
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="text-brand-500 shrink-0" size={20} />
                                <span>hello@organicostore.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-brand-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-brand-300">© 2024 Organico. All rights reserved.</p>
                    <div className="flex gap-6 text-sm text-brand-300">
                        <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
