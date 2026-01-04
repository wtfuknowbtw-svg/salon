import React from 'react';
import Section from '../common/Section';
import Container from '../common/Container';
import Button from '../common/Button';
import { CheckCircle } from 'lucide-react';

const About = () => {
    return (
        <Section id="about" background="cream">
            <Container>
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
                    {/* Image Grid */}
                    <div className="w-full lg:w-1/2 relative">
                        <div className="grid grid-cols-2 gap-4">
                            <img
                                src="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                alt="Salon Interior"
                                className="rounded-lg shadow-lg w-full h-64 object-cover transform translate-y-8"
                            />
                            <img
                                src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                alt="Stylist working"
                                className="rounded-lg shadow-lg w-full h-64 object-cover"
                            />
                        </div>
                    </div>

                    {/* Content */}
                    <div className="w-full lg:w-1/2">
                        <h2 className="text-4xl font-serif font-bold text-navy mb-6">Redefining Beauty & Wellness</h2>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            Founded in 2015, Lumière Salon was born from a desire to create a space where beauty meets tranquility. Our mission is to provide an exceptional salon experience that leaves you feeling refreshed, confident, and beautiful.
                        </p>
                        <p className="text-gray-600 mb-8 leading-relaxed">
                            We believe in sustainable beauty, using only the finest eco-friendly products that are kind to your hair and the planet. Our team of master stylists continuously educates themselves on the latest trends and techniques.
                        </p>

                        <div className="grid grid-cols-2 gap-4 mb-8">
                            <div className="flex items-center space-x-2">
                                <CheckCircle className="text-gold w-5 h-5" />
                                <span className="text-navy font-medium">Certified Masters</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <CheckCircle className="text-gold w-5 h-5" />
                                <span className="text-navy font-medium">Organic Products</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <CheckCircle className="text-gold w-5 h-5" />
                                <span className="text-navy font-medium">Private Suites</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <CheckCircle className="text-gold w-5 h-5" />
                                <span className="text-navy font-medium">Satisfaction Guarantee</span>
                            </div>
                        </div>

                        <Button>Meet Our Team</Button>
                    </div>
                </div>
            </Container>
        </Section>
    );
};

export default About;
