import React from 'react';
import Section from '../common/Section';
import Container from '../common/Container';
import { Star, Quote } from 'lucide-react';

const testimonials = [
    {
        name: "Jennifer Lawrence",
        role: "Client",
        quote: "The best salon experience I've ever had. Elena understood exactly what I wanted and delivered beyond expectations.",
        rating: 5
    },
    {
        name: "Michael Chang",
        role: "Client",
        quote: "Incredible attention to detail. The atmosphere is so relaxing, it feels like a mini-vacation.",
        rating: 5
    },
    {
        name: "Sophia Martinez",
        role: "Client",
        quote: "I've never loved my hair color more! The team is professional, friendly, and truly talented.",
        rating: 5
    }
];

const Testimonials = () => {
    return (
        <Section id="testimonials">
            <Container>
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-serif font-bold text-navy mb-4">Client Love</h2>
                    <div className="w-24 h-1 bg-gold mx-auto mb-6" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((item, index) => (
                        <div key={index} className="bg-gray-50 p-8 rounded-2xl relative">
                            <Quote className="text-gold/20 absolute top-6 right-6 w-12 h-12" />
                            <div className="flex text-gold mb-4">
                                {[...Array(item.rating)].map((_, i) => (
                                    <Star key={i} size={16} fill="currentColor" />
                                ))}
                            </div>
                            <p className="text-gray-600 mb-6 italic leading-relaxed">"{item.quote}"</p>
                            <div>
                                <p className="font-bold text-navy">{item.name}</p>
                                <p className="text-sm text-gray-500">{item.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </Section>
    );
};

export default Testimonials;
