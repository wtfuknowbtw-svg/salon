import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Container = ({ children, className }) => {
    return (
        <div className={twMerge("max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", className)}>
            {children}
        </div>
    );
};

export default Container;
