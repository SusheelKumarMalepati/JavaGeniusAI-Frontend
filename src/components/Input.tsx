import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

const Input: React.FC<InputProps> = ({ label, error, className = '', ...props }) => {
    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-accent mb-2">
                    {label}
                </label>
            )}
            <input
                className={`w-full px-4 py-3 bg-primary-light/50 border border-accent/30 rounded-lg text-white placeholder-body focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all ${error ? 'border-red-500' : ''
                    } ${className}`}
                {...props}
            />
            {error && (
                <p className="mt-1 text-sm text-red-400">{error}</p>
            )}
        </div>
    );
};

export default Input;
