import React, { useState } from 'react';
import Section from '../common/Section';
import Container from '../common/Container';
import Input from '../common/Input';
import Button from '../common/Button';
import useForm from '../../hooks/useForm';
import { checkRateLimit } from '../../utils/security';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

const Contact = () => {
    const [success, setSuccess] = useState(false);
    const { values, errors, isSubmitting, handleChange, handleSubmit, resetForm } = useForm(
        { name: '', email: '', message: '' },
        {
            name: { required: true },
            email: { required: true, type: 'email' },
            message: { required: true, minLength: 10 }
        }
    );

    const onSubmit = async (data) => {
        if (!checkRateLimit('CONTACT')) {
            alert("Please wait before sending another message."); // Generic alert for simplicity or use toast
            return;
        }
        await new Promise(resolve => setTimeout(resolve, 1000));
        setSuccess(true);
        resetForm();
        setTimeout(() => setSuccess(false), 5000);
    };

    return (
        <Section id="contact" background="white">
            <Container>
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-serif font-bold text-navy mb-4">Contact Us</h2>
                    <div className="w-24 h-1 bg-gold mx-auto mb-6" />
                    <p className="text-gray-600">Have questions? We'd love to hear from you.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div className="bg-gray-50 p-8 rounded-xl">
                            <h3 className="text-xl font-bold text-navy mb-6">Get in Touch</h3>
                            <div className="space-y-6">
                                <div className="flex items-start space-x-4">
                                    <div className="bg-white p-3 rounded-full shadow-sm text-gold">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-navy">Visit Us</h4>
                                        <p className="text-gray-600">123 Elegance Boulevard<br />Beverly Hills, CA 90210</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <div className="bg-white p-3 rounded-full shadow-sm text-gold">
                                        <Phone size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-navy">Call Us</h4>
                                        <p className="text-gray-600">(555) 123-4567</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <div className="bg-white p-3 rounded-full shadow-sm text-gold">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-navy">Email Us</h4>
                                        <p className="text-gray-600">hello@lumieresalon.com</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Map Placeholder */}
                        <div className="h-64 bg-gray-200 rounded-xl overflow-hidden shadow-soft">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.7152203632973!2d-118.40251788506456!3d34.07630252393226!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bc04d6d147cf%3A0x2948ce7d04f14e7a!2sBeverly%20Hills%2C%20CA%2090210!5e0!3m2!1sen!2sus!4v1647416348637!5m2!1sen!2sus"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                title="Map"
                            ></iframe>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white rounded-xl">
                        <form onSubmit={(e) => { e.preventDefault(); handleSubmit(onSubmit); }} className="space-y-6">
                            <Input
                                label="Name"
                                name="name"
                                value={values.name}
                                onChange={handleChange}
                                error={errors.name}
                            />
                            <Input
                                label="Email"
                                name="email"
                                type="email"
                                value={values.email}
                                onChange={handleChange}
                                error={errors.email}
                            />
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                                <textarea
                                    name="message"
                                    rows="5"
                                    value={values.message}
                                    onChange={handleChange}
                                    className={`w-full rounded-lg border-gray-300 shadow-sm focus:border-gold focus:ring-gold py-3 px-4 ${errors.message ? 'border-red-500' : ''}`}
                                ></textarea>
                                {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message}</p>}
                            </div>
                            <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>
                                Send Message
                            </Button>
                            {success && (
                                <p className="text-green-600 text-center font-medium mt-4">Message sent successfully!</p>
                            )}
                        </form>
                    </div>
                </div>
            </Container>
        </Section>
    );
};

export default Contact;
