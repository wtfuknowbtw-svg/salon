import React, { useState } from 'react';
import Section from '../common/Section';
import Container from '../common/Container';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const images = [
    { src: "https://images.unsplash.com/photo-1562322140-8baeececf3df", category: "Haircut" },
    { src: "https://images.unsplash.com/photo-1560869713-7d0a29430803", category: "Color" },
    { src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e", category: "Bridal" },
    { src: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1", category: "Styling" },
    { src: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f", category: "Treatment" },
    { src: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f", category: "Haircut" },
];

const Gallery = () => {
    const [selectedImage, setSelectedImage] = useState(null);

    return (
        <Section id="gallery">
            <Container>
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-serif font-bold text-navy mb-4">Our Portfolio</h2>
                    <div className="w-24 h-1 bg-gold mx-auto mb-6" />
                    <p className="text-gray-600">Explore our latest work and transformations.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {images.map((img, index) => (
                        <motion.div
                            key={index}
                            className="relative group cursor-pointer overflow-hidden rounded-lg shadow-md aspect-square"
                            whileHover={{ scale: 1.02 }}
                            onClick={() => setSelectedImage(img.src)}
                        >
                            <img
                                src={`${img.src}?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80`}
                                alt={img.category}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <span className="text-white font-serif text-xl tracking-wider">{img.category}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Lightbox Modal */}
                <AnimatePresence>
                    {selectedImage && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
                            onClick={() => setSelectedImage(null)}
                        >
                            <button
                                className="absolute top-4 right-4 text-white hover:text-gold transition-colors"
                                onClick={() => setSelectedImage(null)}
                            >
                                <X size={32} />
                            </button>
                            <motion.img
                                initial={{ scale: 0.9 }}
                                animate={{ scale: 1 }}
                                src={`${selectedImage}?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=90`}
                                className="max-w-full max-h-[90vh] rounded-lg shadow-2xl"
                                onClick={(e) => e.stopPropagation()}
                            />
                        </motion.div>
                    )}
                </AnimatePresence>
            </Container>
        </Section>
    );
};

export default Gallery;
