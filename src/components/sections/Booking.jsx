import React, { useState } from 'react';
import Section from '../common/Section';
import Container from '../common/Container';
import Button from '../common/Button';
import Input from '../common/Input';
import useForm from '../../hooks/useForm';
import { checkRateLimit } from '../../utils/security';
import { Calendar, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Booking = () => {
    const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error', 'rate-limit'

    const { values, errors, isSubmitting, handleChange, handleSubmit, resetForm } = useForm(
        {
            name: '',
            email: '',
            phone: '',
            service: '',
            date: '',
            time: '',
            notes: ''
        },
        {
            name: { required: true, minLength: 2, maxLength: 50, pattern: /^[a-zA-Z\s\-']+$/ },
            email: { required: true, type: 'email' },
            phone: { required: true, type: 'phone' },
            service: { required: true },
            date: { required: true },
        }
    );

    const onSubmit = async (data) => {
        // 1. Rate Limiting Check
        if (!checkRateLimit('BOOKING')) {
            setSubmitStatus('rate-limit');
            return;
        }

        // 2. Simulate API Call
        await new Promise(resolve => setTimeout(resolve, 1500));

        // 3. Success
        console.log('Booking Data:', data);
        setSubmitStatus('success');
        resetForm();

        // Reset status after 5 seconds
        setTimeout(() => setSubmitStatus(null), 5000);
    };

    return (
        <Section id="booking" background="light">
            <Container>
                <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
                    {/* Info Side */}
                    <div className="bg-navy p-10 text-white md:w-1/3 flex flex-col justify-between">
                        <div>
                            <h2 className="text-3xl font-serif font-bold mb-6">Book Appointment</h2>
                            <p className="text-gray-300 mb-8 leading-relaxed">
                                Ready to transform your look? Schedule your visit today. We recommend booking 2-3 days in advance.
                            </p>
                            <div className="space-y-4">
                                <div className="flex items-center space-x-3">
                                    <div className="bg-white/10 p-2 rounded-full">
                                        <Calendar size={20} className="text-gold" />
                                    </div>
                                    <span>Mon-Sat availability</span>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <div className="bg-white/10 p-2 rounded-full">
                                        <Clock size={20} className="text-gold" />
                                    </div>
                                    <span>1 hour sessions</span>
                                </div>
                            </div>
                        </div>
                        <div className="mt-12">
                            <p className="text-sm text-gray-400">
                                Cancelation Policy: Please notify us at least 24 hours in advance.
                            </p>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="p-10 md:w-2/3 relative">
                        <form onSubmit={(e) => { e.preventDefault(); handleSubmit(onSubmit); }} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Input
                                    id="name"
                                    name="name"
                                    label="Full Name"
                                    value={values.name}
                                    onChange={handleChange}
                                    error={errors.name}
                                    placeholder="Jane Doe"
                                />
                                <Input
                                    id="phone"
                                    name="phone"
                                    label="Phone Number"
                                    value={values.phone}
                                    onChange={handleChange}
                                    error={errors.phone}
                                    placeholder="+1 (555) 000-0000"
                                />
                            </div>

                            <Input
                                id="email"
                                name="email"
                                label="Email Address"
                                type="email"
                                value={values.email}
                                onChange={handleChange}
                                error={errors.email}
                                placeholder="jane@example.com"
                            />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-1">Service</label>
                                    <select
                                        id="service"
                                        name="service"
                                        value={values.service}
                                        onChange={handleChange}
                                        className={`w-full rounded-lg border-gray-300 shadow-sm focus:border-gold focus:ring-gold py-3 px-4 ${errors.service ? 'border-red-500' : ''}`}
                                    >
                                        <option value="">Select a service</option>
                                        <option value="Haircut">Haircut & Style</option>
                                        <option value="Color">Color & Highlights</option>
                                        <option value="Treatment">Spa Treatment</option>
                                        <option value="Bridal">Bridal Package</option>
                                        <option value="Mens">Men's Grooming</option>
                                    </select>
                                    {errors.service && <p className="mt-1 text-sm text-red-600">{errors.service}</p>}
                                </div>

                                <Input
                                    id="date"
                                    name="date"
                                    label="Preferred Date"
                                    type="date"
                                    value={values.date}
                                    onChange={handleChange}
                                    error={errors.date}
                                    min={new Date().toISOString().split('T')[0]}
                                />
                            </div>

                            <div>
                                <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">Additional Notes</label>
                                <textarea
                                    id="notes"
                                    name="notes"
                                    rows="3"
                                    value={values.notes}
                                    onChange={handleChange}
                                    className="w-full rounded-lg border-gray-300 shadow-sm focus:border-gold focus:ring-gold py-3 px-4"
                                    placeholder="Any special requests or allergies?"
                                />
                            </div>

                            <div className="pt-2">
                                <Button type="submit" className="w-full" loading={isSubmitting}>
                                    Confirm Booking
                                </Button>
                            </div>
                        </form>

                        {/* Status Messages */}
                        <AnimatePresence>
                            {submitStatus && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className={`absolute inset-0 bg-white/95 backdrop-blur-sm flex items-center justify-center p-6 rounded-lg text-center z-10`}
                                >
                                    {submitStatus === 'success' && (
                                        <div className="text-green-600">
                                            <CheckCircle className="w-16 h-16 mx-auto mb-4" />
                                            <h3 className="text-2xl font-bold mb-2">Booking Confirmed!</h3>
                                            <p className="text-gray-600">We've sent a confirmation email to {values.email}.</p>
                                        </div>
                                    )}
                                    {submitStatus === 'rate-limit' && (
                                        <div className="text-red-500">
                                            <AlertCircle className="w-16 h-16 mx-auto mb-4" />
                                            <h3 className="text-2xl font-bold mb-2">Too Many Requests</h3>
                                            <p className="text-gray-600">Please wait a while before submitting another booking.</p>
                                        </div>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </Container>
        </Section>
    );
};

export default Booking;
