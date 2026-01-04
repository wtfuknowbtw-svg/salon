import React, { forwardRef } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Input = forwardRef(({
    label,
    error,
    helperText,
    className,
    id,
    type = "text",
    ...props
}, ref) => {
    return (
        <div className="w-full">
            {label && (
                <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
                    {label}
                </label>
            )}
            <input
                ref={ref}
                id={id}
                type={type}
                className={twMerge(
                    "w-full rounded-lg border-gray-300 shadow-sm focus:border-gold focus:ring-gold transition-colors duration-200 py-3 px-4",
                    error && "border-red-500 focus:border-red-500 focus:ring-red-500",
                    className
                )}
                aria-invalid={error ? "true" : "false"}
                {...props}
            />
            {error && (
                <p className="mt-1 text-sm text-red-600" role="alert">{error}</p>
            )}
            {helperText && !error && (
                <p className="mt-1 text-sm text-gray-500">{helperText}</p>
            )}
        </div>
    );
});

Input.displayName = "Input";

export default Input;
