import React from 'react';
import Section from '../common/Section';
import Container from '../common/Container';
import Button from '../common/Button';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

const packages = [
    {
        name: "Essential Glow",
        price: "150",
        features: ["Haircut & Style", "Deep Conditioning", "Scalp Massage"],
        recommended: false
    },
    {
        name: "Luxe Transformation",
        price: "280",
        features: ["Full Balayage/Color", "Precision Cut", "Gloss Treatment", "Blowout"],
        recommended: true
    },
    {
        name: "Total Indulgence",
        price: "350",
        features: ["Custom Color", "Spa Treatment", "Manicure/Pedicure", "Take-home Kit"],
        recommended: false
    }
];

const Pricing = () => {
    return (
        <Section id="pricing">
            <Container>
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-serif font-bold text-navy mb-4">Packages</h2>
                    <div className="w-24 h-1 bg-gold mx-auto mb-6" />
                    <p className="text-gray-600">Curated experiences for your ultimate pampering.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {packages.map((pkg, index) => (
                        <motion.div
                            key={index}
                            className={`relative bg-white rounded-2xl shadow-soft p-8 border ${pkg.recommended ? 'border-gold ring-1 ring-gold/50' : 'border-gray-100'}`}
                            whileHover={{ y: -8 }}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            {pkg.recommended && (
                                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gold text-white px-4 py-1 rounded-full text-sm font-bold tracking-wide">
                                    MOST POPULAR
                                </div>
                            )}
                            <h3 className="text-2xl font-serif font-bold text-navy mb-2">{pkg.name}</h3>
                            <div className="text-4xl font-bold text-gold mb-8">${pkg.price}</div>

                            <ul className="space-y-4 mb-8">
                                {pkg.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center text-gray-600">
                                        <Check className="text-gold w-5 h-5 mr-3" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <Button
                                variant={pkg.recommended ? 'primary' : 'outline'}
                                className="w-full"
                                onClick={() => document.getElementById('booking').scrollIntoView({ behavior: 'smooth' })}
                            >
                                Book Now
                            </Button>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </Section>
    );
};

export default Pricing;
