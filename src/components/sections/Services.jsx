import React from 'react';
import Section from '../common/Section';
import Container from '../common/Container';
import { Scissors, Sparkles, User, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
    {
        icon: <Scissors className="w-8 h-8 text-gold" />,
        title: "Haircuts & Styling",
        description: "Precision cuts and expert styling tailored to your unique features and lifestyle.",
        price: "from $65"
    },
    {
        icon: <Sparkles className="w-8 h-8 text-gold" />,
        title: "Color & Highlights",
        description: "Vibrant custom color, balayage, and restorative treatments for healthy shine.",
        price: "from $120"
    },
    {
        icon: <Heart className="w-8 h-8 text-gold" />,
        title: "Bridal & Events",
        description: "Stunning looks for your special day. On-site services available for wedding parties.",
        price: "Consultation"
    },
    {
        icon: <User className="w-8 h-8 text-gold" />,
        title: "Men's Grooming",
        description: "Classic cuts, beard trims, and grooming services in a relaxing atmosphere.",
        price: "from $45"
    }
];

const Services = () => {
    return (
        <Section id="services">
            <Container>
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-serif font-bold text-navy mb-4">Our Services</h2>
                    <div className="w-24 h-1 bg-gold mx-auto mb-6" />
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        We offer a comprehensive range of hair and beauty services designed to help you look and feel your absolute best.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            className="bg-white p-8 rounded-xl shadow-soft hover:shadow-lift transition-all duration-300 group border border-gray-100"
                            whileHover={{ y: -5 }}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold text-navy mb-3">{service.title}</h3>
                            <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                                {service.description}
                            </p>
                            <p className="font-serif text-gold font-bold">{service.price}</p>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </Section>
    );
};

export default Services;
