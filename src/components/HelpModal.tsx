import React from 'react';
import { X, Code2, Search, Bug, Sparkles, CheckCircle, AlertCircle } from 'lucide-react';

interface HelpModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="glass-card max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-2xl">
                {/* Header */}
                <div className="sticky top-0 glass-card border-b border-border/50 p-6 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-accent/20 rounded-xl flex items-center justify-center border border-accent/30">
                            <Code2 className="w-6 h-6 text-accent" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-white">JavaGenius AI</h2>
                            <p className="text-sm text-accent">Help & Documentation</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                    >
                        <X className="w-6 h-6 text-white" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-8">
                    {/* Overview */}
                    <section>
                        <h3 className="text-xl font-semibold text-white mb-3 flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-accent" />
                            What is JavaGenius AI?
                        </h3>
                        <p className="text-body leading-relaxed">
                            JavaGenius AI is an intelligent assistant for Java and Spring Boot developers. It helps you generate projects,
                            analyze code quality, and debug errors using advanced AI technology.
                        </p>
                    </section>

                    {/* Features */}
                    <section>
                        <h3 className="text-xl font-semibold text-white mb-4">Features</h3>
                        <div className="space-y-4">
                            {/* Project Generator */}
                            <div className="bg-primary-light/20 rounded-lg p-4 border border-border/30">
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <Sparkles className="w-5 h-5 text-accent" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-semibold text-white mb-2">Project Generator</h4>
                                        <p className="text-body mb-3">
                                            Generate complete Spring Boot projects from natural language descriptions.
                                        </p>
                                        <div className="space-y-2">
                                            <div className="flex items-start gap-2">
                                                <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                                                <span className="text-sm text-body">Describe your project in plain English</span>
                                            </div>
                                            <div className="flex items-start gap-2">
                                                <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                                                <span className="text-sm text-body">Choose Java version (17 or 21)</span>
                                            </div>
                                            <div className="flex items-start gap-2">
                                                <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                                                <span className="text-sm text-body">Download ready-to-run Spring Boot project</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Code Analyzer */}
                            <div className="bg-primary-light/20 rounded-lg p-4 border border-border/30">
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <Search className="w-5 h-5 text-accent" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-semibold text-white mb-2">Code Analyzer</h4>
                                        <p className="text-body mb-3">
                                            Get instant feedback on code quality, performance, and security.
                                        </p>
                                        <div className="space-y-2">
                                            <div className="flex items-start gap-2">
                                                <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                                                <span className="text-sm text-body">Analyze single files or entire projects</span>
                                            </div>
                                            <div className="flex items-start gap-2">
                                                <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                                                <span className="text-sm text-body">Get quality scores and complexity metrics</span>
                                            </div>
                                            <div className="flex items-start gap-2">
                                                <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                                                <span className="text-sm text-body">Receive refactored code suggestions</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Error Resolver */}
                            <div className="bg-primary-light/20 rounded-lg p-4 border border-border/30">
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <Bug className="w-5 h-5 text-accent" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-semibold text-white mb-2">Error Resolver</h4>
                                        <p className="text-body mb-3">
                                            Debug stack traces and exceptions with AI-powered analysis.
                                        </p>
                                        <div className="space-y-2">
                                            <div className="flex items-start gap-2">
                                                <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                                                <span className="text-sm text-body">Paste your stack trace</span>
                                            </div>
                                            <div className="flex items-start gap-2">
                                                <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                                                <span className="text-sm text-body">Get root cause analysis</span>
                                            </div>
                                            <div className="flex items-start gap-2">
                                                <CheckCircle className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                                                <span className="text-sm text-body">Receive fix suggestions and prevention tips</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Tips */}
                    <section>
                        <h3 className="text-xl font-semibold text-white mb-4">Tips for Best Results</h3>
                        <div className="space-y-3">
                            <div className="flex items-start gap-3">
                                <AlertCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                <div>
                                    <p className="text-body">
                                        <span className="text-white font-medium">Be specific:</span> Provide detailed descriptions for project generation
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <AlertCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                <div>
                                    <p className="text-body">
                                        <span className="text-white font-medium">Include context:</span> When debugging, add relevant code context with stack traces
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <AlertCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                <div>
                                    <p className="text-body">
                                        <span className="text-white font-medium">Be patient:</span> AI analysis may take 10-30 seconds for complex requests
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default HelpModal;
