import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { clsx } from 'clsx';
import Container from '../common/Container';
import Button from '../common/Button';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Services', href: '#services' },
        { name: 'About', href: '#about' },
        { name: 'Gallery', href: '#gallery' },
        { name: 'Testimonials', href: '#testimonials' },
        { name: 'Contact', href: '#contact' },
    ];

    const handleLinkClick = (e, href) => {
        e.preventDefault();
        setIsOpen(false);
        const element = document.querySelector(href);
        if (element) {
            const offsetTop = element.offsetTop - 80; // Adjust for fixed header
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    };

    return (
        <nav
            className={clsx(
                "fixed w-full z-50 transition-all duration-300",
                isScrolled ? "bg-white/95 backdrop-blur-sm shadow-sm py-4" : "bg-transparent py-6"
            )}
        >
            <Container>
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <a href="#" onClick={(e) => handleLinkClick(e, '#home')} className="flex items-center">
                        <span className={clsx(
                            "text-2xl font-serif font-bold tracking-tight transition-colors",
                            isScrolled ? "text-navy" : "text-navy" // Always navy for reliability or change based on hero bg
                        )}>
                            Lumière<span className="text-gold">.</span>
                        </span>
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={(e) => handleLinkClick(e, link.href)}
                                className="text-navy hover:text-gold font-medium transition-colors"
                            >
                                {link.name}
                            </a>
                        ))}
                        <Button
                            size="sm"
                            onClick={(e) => handleLinkClick(e, '#booking')}
                        >
                            Book Now
                        </Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-navy hover:text-gold transition-colors p-2"
                            aria-label="Toggle menu"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </Container>

            {/* Mobile Navigation and Animation */}
            <div
                className={clsx(
                    "md:hidden fixed inset-0 bg-white z-40 transform transition-transform duration-300 ease-in-out pt-24 px-6",
                    isOpen ? "translate-x-0" : "translate-x-full"
                )}
            >
                <div className="flex flex-col space-y-6">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={(e) => handleLinkClick(e, link.href)}
                            className="text-xl font-serif text-navy hover:text-gold border-b border-gray-100 pb-2"
                        >
                            {link.name}
                        </a>
                    ))}
                    <Button
                        className="w-full mt-4"
                        onClick={(e) => handleLinkClick(e, '#booking')}
                    >
                        Book Appointment
                    </Button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
