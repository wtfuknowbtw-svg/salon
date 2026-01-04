import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Section = ({
    children,
    id,
    className,
    background = 'white'
}) => {
    const bgColors = {
        white: 'bg-white',
        light: 'bg-gray-50',
        cream: 'bg-[#F5F3F0]',
    };

    return (
        <section
            id={id}
            className={twMerge(
                "py-16 md:py-24",
                bgColors[background],
                className
            )}
        >
            {children}
        </section>
    );
};

export default Section;
