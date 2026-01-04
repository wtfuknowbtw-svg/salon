import React from 'react';
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail, Clock } from 'lucide-react';
import Container from '../common/Container';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-50 pt-16 pb-8 border-t border-gray-200">
            <Container>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <span className="text-2xl font-serif font-bold text-navy">
                            Lumière<span className="text-gold">.</span>
                        </span>
                        <p className="text-gray-600 leading-relaxed">
                            Experience the art of beauty in a sanctuary designed for your relaxation and renewal.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-gold transition-colors" aria-label="Instagram">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-gold transition-colors" aria-label="Facebook">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-gold transition-colors" aria-label="Twitter">
                                <Twitter size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold text-navy mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            {['Services', 'About Us', 'Gallery', 'Testimonials', 'Book Appointment'].map((item) => (
                                <li key={item}>
                                    <a href={`#${item.toLowerCase().replace(' ', '')}`} className="text-gray-600 hover:text-gold transition-colors">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-bold text-navy mb-6">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start">
                                <MapPin size={20} className="text-gold mt-1 mr-3 flex-shrink-0" />
                                <span className="text-gray-600">123 Elegance Boulevard,<br />Beverly Hills, CA 90210</span>
                            </li>
                            <li className="flex items-center">
                                <Phone size={20} className="text-gold mr-3 flex-shrink-0" />
                                <a href="tel:+1234567890" className="text-gray-600 hover:text-gold">(555) 123-4567</a>
                            </li>
                            <li className="flex items-center">
                                <Mail size={20} className="text-gold mr-3 flex-shrink-0" />
                                <a href="mailto:hello@lumieresalon.com" className="text-gray-600 hover:text-gold">hello@lumieresalon.com</a>
                            </li>
                        </ul>
                    </div>

                    {/* Hours */}
                    <div>
                        <h4 className="text-lg font-bold text-navy mb-6">Opening Hours</h4>
                        <ul className="space-y-3 text-gray-600">
                            <li className="flex justify-between">
                                <span>Mon - Fri</span>
                                <span>9:00 AM - 8:00 PM</span>
                            </li>
                            <li className="flex justify-between">
                                <span>Saturday</span>
                                <span>10:00 AM - 6:00 PM</span>
                            </li>
                            <li className="flex justify-between">
                                <span>Sunday</span>
                                <span>Closed</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p>&copy; {currentYear} Lumière Salon. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
                    </div>
                </div>
            </Container>
        </footer>
    );
};

export default Footer;
