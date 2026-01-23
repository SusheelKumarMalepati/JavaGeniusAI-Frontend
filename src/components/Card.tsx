import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    hover?: boolean;
}

const Card: React.FC<CardProps> = ({ children, className = '', hover = false }) => {
    const hoverStyles = hover ? 'hover:shadow-card-hover hover:-translate-y-1 hover:border-accent/50' : '';

    return (
        <div className={`glass-card rounded-xl p-8 transition-all duration-300 ${hoverStyles} ${className}`}>
            {children}
        </div>
    );
};

export default Card;
