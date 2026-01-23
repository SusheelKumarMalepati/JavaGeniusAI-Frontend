import React from 'react';
import { Mail } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="w-full py-8 px-6 mt-auto border-t border-border/50 bg-card/30 backdrop-blur-sm">
            <div className="flex flex-col items-center justify-center gap-3 text-sm text-body text-center">
                <div className="flex items-center gap-2">
                    <span className="font-medium text-white">Created by:</span>
                    <span>Malepati Susheel Kumar</span>
                </div>

                <a
                    href="mailto:susheelmalepati2004@gmail.com"
                    className="flex items-center gap-2 hover:text-accent transition-colors"
                >
                    <Mail className="w-4 h-4" />
                    <span>susheelmalepati2004@gmail.com</span>
                </a>

                <div className="text-body/60 text-xs">
                    &copy; 2026-{currentYear} JavaGenius AI
                </div>
            </div>
        </footer>
    );
};

export default Footer;
