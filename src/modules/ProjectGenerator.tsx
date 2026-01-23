import React, { useState } from 'react';
import { Download, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import Card from '../components/Card';
import Button from '../components/Button';
import TextArea from '../components/TextArea';
import { useAppStore } from '../store/useAppStore';
import javaGeniusService from '../services/javaGeniusService';

const ProjectGenerator: React.FC = () => {
    const [prompt, setPrompt] = useState('');
    const [javaVersion, setJavaVersion] = useState<'17' | '21'>('21');
    const { isGenerating, setGenerating } = useAppStore();

    const handleGenerate = async () => {
        if (!prompt.trim() || prompt.length < 10) {
            toast.error('Please provide a detailed project description (at least 10 characters)');
            return;
        }

        if (prompt.length > 2000) {
            toast.error('Project description is too long (max 2000 characters)');
            return;
        }

        setGenerating(true);
        const loadingToast = toast.loading('Generating your Spring Boot project...');

        try {
            const blob = await javaGeniusService.generateProject({
                prompt,
                javaVersion,
            });

            // Create download link
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = 'spring-boot-project.zip';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);

            toast.success('Project generated successfully! Download started.', { id: loadingToast });
            setPrompt('');
        } catch (error) {
            toast.error(error instanceof Error ? error.message : 'Failed to generate project', {
                id: loadingToast,
            });
        } finally {
            setGenerating(false);
        }
    };

    return (
        <div className="min-h-full bg-gradient-to-br from-primary via-primary-light to-primary py-8 px-4 relative overflow-hidden">
            {/* Gradient Orbs */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
            <div className="max-w-4xl mx-auto relative z-10">
                {/* Hero Section */}
                <div className="text-center mb-12 animate-fade-in">
                    <div className="inline-flex items-center gap-2 bg-accent/20 text-accent px-4 py-2 rounded-full mb-4">
                        <Sparkles className="w-4 h-4" />
                        <span className="text-sm font-medium">AI-Powered Project Generation</span>
                    </div>
                    <h1 className="text-3xl font-bold text-heading mb-4 font-heading">
                        Generate Spring Boot Projects
                    </h1>
                    <p className="text-xl text-body max-w-2xl mx-auto">
                        Describe your project in natural language and get a complete, production-ready Spring Boot application in seconds.
                    </p>
                </div>

                {/* Main Card */}
                <Card className="animate-slide-up">
                    <div className="space-y-6">
                        {/* Project Description */}
                        <TextArea
                            label="Project Description"
                            placeholder="Example: Create a Spring Boot e-commerce backend with Spring Security, JWT authentication, PostgreSQL database, and Stripe payment integration"
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            rows={6}
                            className="font-mono text-sm"
                        />

                        <div className="flex items-center justify-between text-sm text-body">
                            <span>{prompt.length} / 2000 characters</span>
                            {prompt.length < 10 && prompt.length > 0 && (
                                <span className="text-red-500">Minimum 10 characters required</span>
                            )}
                        </div>

                        {/* Java Version Selector */}
                        <div>
                            <label className="block text-sm font-medium text-heading mb-3">
                                Java Version
                            </label>
                            <div className="flex gap-4">
                                <button
                                    onClick={() => setJavaVersion('17')}
                                    className={`flex-1 py-3 px-6 rounded-lg border-2 transition-all ${javaVersion === '17'
                                        ? 'border-accent bg-accent/10 text-accent font-semibold'
                                        : 'border-border hover:border-accent/50'
                                        }`}
                                >
                                    Java 17 LTS
                                </button>
                                <button
                                    onClick={() => setJavaVersion('21')}
                                    className={`flex-1 py-3 px-6 rounded-lg border-2 transition-all ${javaVersion === '21'
                                        ? 'border-accent bg-accent/10 text-accent font-semibold'
                                        : 'border-border hover:border-accent/50'
                                        }`}
                                >
                                    Java 21 LTS (Recommended)
                                </button>
                            </div>
                        </div>

                        {/* Generate Button */}
                        <Button
                            variant="primary"
                            onClick={handleGenerate}
                            loading={isGenerating}
                            disabled={isGenerating || prompt.length < 10}
                            className="w-full text-lg py-4"
                        >
                            {isGenerating ? (
                                'Generating Project...'
                            ) : (
                                <>
                                    <Download className="w-5 h-5" />
                                    Generate & Download Project
                                </>
                            )}
                        </Button>
                    </div>
                </Card>

                {/* Features */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                    <Card hover className="text-center">
                        <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Sparkles className="w-6 h-6 text-accent" />
                        </div>
                        <h3 className="font-semibold text-heading mb-2">AI-Powered</h3>
                        <p className="text-sm text-body">
                            Leverages Google Gemini to understand your requirements and generate optimal code structure
                        </p>
                    </Card>

                    <Card hover className="text-center">
                        <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Download className="w-6 h-6 text-accent" />
                        </div>
                        <h3 className="font-semibold text-heading mb-2">Ready to Run</h3>
                        <p className="text-sm text-body">
                            Complete project with pom.xml, controllers, services, and configuration files
                        </p>
                    </Card>

                    <Card hover className="text-center">
                        <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <h3 className="font-semibold text-heading mb-2">Best Practices</h3>
                        <p className="text-sm text-body">
                            Follows Spring Boot conventions and industry-standard project structure
                        </p>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default ProjectGenerator;
