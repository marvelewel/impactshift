import React from 'react';

interface SectionWrapperProps {
    children: React.ReactNode;
    className?: string;
    id?: string;
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({ children, className = "", id }) => {
    return (
        <section id={id} className={`py-16 md:py-24 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto ${className}`}>
            {children}
        </section>
    );
};

export default SectionWrapper;
