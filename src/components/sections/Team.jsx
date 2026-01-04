import React from 'react';
import Section from '../common/Section';
import Container from '../common/Container';

const team = [
    {
        name: "Elena Rossi",
        role: "Master Stylist",
        image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        bio: "With over 15 years of experience in Milan and Paris, Elena brings international flair to every cut."
    },
    {
        name: "David Chen",
        role: "Color Specialist",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        bio: "David is known for his transformative balayage techniques and ability to find the perfect shade for any skin tone."
    },
    {
        name: "Sarah Jenkins",
        role: "Bridal Expert",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        bio: "Sarah specializes in intricate updos and long-lasting styles for your most important moments."
    }
];

const Team = () => {
    return (
        <Section id="team" background="cream">
            <Container>
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-serif font-bold text-navy mb-4">Meet Our Artists</h2>
                    <div className="w-24 h-1 bg-gold mx-auto mb-6" />
                    <p className="text-gray-600">Passionate professionals dedicated to your beauty.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {team.map((member, index) => (
                        <div key={index} className="bg-white rounded-xl overflow-hidden shadow-soft hover:shadow-lift transition-all duration-300">
                            <div className="h-64 overflow-hidden">
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                                />
                            </div>
                            <div className="p-6 text-center">
                                <h3 className="text-xl font-bold text-navy mb-1">{member.name}</h3>
                                <p className="text-gold font-medium mb-4">{member.role}</p>
                                <p className="text-gray-500 text-sm leading-relaxed">{member.bio}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </Section>
    );
};

export default Team;
