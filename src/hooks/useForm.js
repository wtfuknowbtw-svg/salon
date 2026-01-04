import { useState, useCallback } from 'react';
import { sanitizeInput, validateField } from '../utils/security';

export const useForm = (initialState = {}, validationRules = {}) => {
    const [values, setValues] = useState(initialState);
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = useCallback((e) => {
        const { name, value } = e.target;
        // Sanitize input on change specific for text fields if needed, 
        // or just sanitize on submit. Here we keep raw for editing, sanitize on submit.
        setValues(prev => ({ ...prev, [name]: value }));

        // Clear error specific to this field on change
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    }, [errors]);

    const validate = useCallback(() => {
        const newErrors = {};
        let isValid = true;

        Object.keys(validationRules).forEach(key => {
            const error = validateField(key, values[key], validationRules[key]);
            if (error) {
                newErrors[key] = error;
                isValid = false;
            }
        });

        setErrors(newErrors);
        return isValid;
    }, [values, validationRules]);

    const handleSubmit = async (onSubmit) => {
        setIsSubmitting(true);

        if (validate()) {
            try {
                // Sanitize all string values before submission
                const sanitizedValues = Object.keys(values).reduce((acc, key) => {
                    acc[key] = sanitizeInput(values[key]);
                    return acc;
                }, {});

                await onSubmit(sanitizedValues);
            } catch (error) {
                console.error("Form submission error:", error);
            }
        }

        setIsSubmitting(false);
    };

    const resetForm = () => {
        setValues(initialState);
        setErrors({});
    };

    return {
        values,
        errors,
        isSubmitting,
        handleChange,
        handleSubmit,
        setValues,
        resetForm
    };
};

export default useForm;
