import React from 'react';
import Container from '../common/Container';
import Button from '../common/Button';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <div id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
                    alt="Luxury Salon Interior"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20" /> {/* 20% overlay as requested */}
            </div>

            <Container className="relative z-10 text-center text-white">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-5xl md:text-7xl font-bold font-serif mb-6 leading-tight">
                        Elevate Your <span className="text-gold italic">Beauty</span>
                    </h1>
                    <p className="text-xl md:text-2xl font-light mb-10 max-w-2xl mx-auto text-white/90">
                        Experience the pinnacle of hair artistry and relaxation in our modern sanctuary.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg" className="shadow-lg hover:scale-105 transform">
                            Book Appointment
                        </Button>
                        <Button variant="white" size="lg" className="shadow-lg hover:scale-105 transform">
                            Explore Services
                        </Button>
                    </div>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                >
                    <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
                        <div className="w-1 h-2 bg-white rounded-full mt-2" />
                    </div>
                </motion.div>
            </Container>
        </div>
    );
};

export default Hero;
