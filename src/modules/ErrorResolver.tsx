import React, { useState } from 'react';
import { Bug, Copy, ExternalLink, Lightbulb, AlertTriangle } from 'lucide-react';
import toast from 'react-hot-toast';
import Card from '../components/Card';
import Button from '../components/Button';
import TextArea from '../components/TextArea';
import Input from '../components/Input';
import CodeEditor from '../components/CodeEditor';
import { useAppStore } from '../store/useAppStore';
import javaGeniusService from '../services/javaGeniusService';
import type { DebugResponse } from '../services/javaGeniusService';

const ErrorResolver: React.FC = () => {
    const [stackTrace, setStackTrace] = useState('');
    const [context, setContext] = useState('');
    const [result, setResult] = useState<DebugResponse | null>(null);
    const { isDebugging, setDebugging } = useAppStore();

    const handleDebug = async () => {
        if (!stackTrace.trim()) {
            toast.error('Please enter a stack trace or error message');
            return;
        }

        if (stackTrace.length > 100000) {
            toast.error('Stack trace is too long (max 100,000 characters)');
            return;
        }

        setDebugging(true);
        const loadingToast = toast.loading('Analyzing error...');

        try {
            const response = await javaGeniusService.debugError({
                stackTrace,
                context: context.trim() || undefined,
            });
            setResult(response);
            toast.success('Error analyzed successfully!', { id: loadingToast });
        } catch (error) {
            toast.error(error instanceof Error ? error.message : 'Failed to analyze error', {
                id: loadingToast,
            });
        } finally {
            setDebugging(false);
        }
    };

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        toast.success('Copied to clipboard!');
    };

    return (
        <div className="min-h-full bg-gradient-to-br from-primary via-primary-light to-primary py-8 px-4 relative overflow-hidden">
            {/* Gradient Orbs */}
            <div className="absolute top-40 left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-40 right-20 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center mb-12 animate-fade-in">
                    <div className="inline-flex items-center gap-2 bg-accent/20 text-accent px-4 py-2 rounded-full mb-4">
                        <Bug className="w-4 h-4" />
                        <span className="text-sm font-medium">AI Error Resolution</span>
                    </div>
                    <h1 className="text-3xl font-bold text-heading mb-4 font-heading">
                        Debug Java Errors
                    </h1>
                    <p className="text-xl text-body max-w-2xl mx-auto">
                        Paste your stack trace and get instant root cause analysis with actionable fixes for Java, Spring, and Spring Boot errors.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Input Section */}
                    <div className="space-y-4 animate-slide-up">
                        <Card>
                            <h2 className="text-2xl font-semibold text-heading mb-4 flex items-center gap-2">
                                <AlertTriangle className="w-6 h-6 text-accent" />
                                Error Details
                            </h2>

                            <div className="space-y-4">
                                <TextArea
                                    label="Stack Trace / Exception Message *"
                                    placeholder="Paste your full Java stack trace here...&#10;&#10;Example:&#10;Exception in thread &quot;main&quot; java.lang.NullPointerException: Cannot invoke &quot;String.length()&quot; because &quot;name&quot; is null&#10;    at com.example.UserService.validateUser(UserService.java:15)&#10;    at com.example.Main.main(Main.java:8)"
                                    value={stackTrace}
                                    onChange={(e) => setStackTrace(e.target.value)}
                                    rows={12}
                                    className="font-mono text-sm"
                                />

                                <Input
                                    label="Additional Context (Optional)"
                                    placeholder="e.g., This happens during user registration when submitting the form"
                                    value={context}
                                    onChange={(e) => setContext(e.target.value)}
                                    maxLength={1000}
                                />

                                <div className="text-sm text-body">
                                    {stackTrace.length} / 100,000 characters
                                </div>

                                <Button
                                    variant="primary"
                                    onClick={handleDebug}
                                    loading={isDebugging}
                                    disabled={isDebugging || !stackTrace.trim()}
                                    className="w-full"
                                >
                                    {isDebugging ? 'Analyzing...' : (
                                        <>
                                            <Bug className="w-5 h-5" />
                                            Debug Error
                                        </>
                                    )}
                                </Button>
                            </div>
                        </Card>
                    </div>

                    {/* Results Section */}
                    <div className="space-y-4 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                        {result ? (
                            <>
                                {/* Root Cause */}
                                <Card className="border-l-4 border-l-red-500">
                                    <h3 className="text-lg font-semibold text-heading mb-3 flex items-center gap-2">
                                        <AlertTriangle className="w-5 h-5 text-red-500" />
                                        Root Cause
                                    </h3>
                                    <p className="text-body font-medium leading-relaxed">{result.rootCause}</p>
                                </Card>

                                {/* Explanation */}
                                <Card>
                                    <h3 className="text-lg font-semibold text-heading mb-3">Detailed Explanation</h3>
                                    <p className="text-body leading-relaxed whitespace-pre-line">{result.explanation}</p>
                                </Card>

                                {/* Fix */}
                                <Card className="border-l-4 border-l-green-500">
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="text-lg font-semibold text-heading flex items-center gap-2">
                                            <Lightbulb className="w-5 h-5 text-green-500" />
                                            Solution
                                        </h3>
                                        <Button
                                            variant="secondary"
                                            onClick={() => copyToClipboard(result.fix)}
                                            className="text-sm py-2 px-4"
                                        >
                                            <Copy className="w-4 h-4" />
                                            Copy Fix
                                        </Button>
                                    </div>

                                    {/* Check if fix contains code */}
                                    {result.fix.includes('public') || result.fix.includes('class') || result.fix.includes('{') ? (
                                        <CodeEditor
                                            value={result.fix}
                                            onChange={() => { }}
                                            height="300px"
                                            readOnly
                                        />
                                    ) : (
                                        <div className="bg-gray-50 rounded-lg p-4">
                                            <pre className="text-sm text-body whitespace-pre-wrap font-mono">
                                                {result.fix}
                                            </pre>
                                        </div>
                                    )}
                                </Card>

                                {/* Prevention Tips */}
                                {result.preventionTips.length > 0 && (
                                    <Card>
                                        <h3 className="text-lg font-semibold text-heading mb-4 flex items-center gap-2">
                                            <Lightbulb className="w-5 h-5 text-accent" />
                                            Prevention Tips
                                        </h3>
                                        <ul className="space-y-2">
                                            {result.preventionTips.map((tip, index) => (
                                                <li key={index} className="flex items-start gap-2">
                                                    <span className="text-accent mt-1">•</span>
                                                    <span className="text-body">{tip}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </Card>
                                )}

                                {/* Related Documentation */}
                                {result.relatedDocs.length > 0 && (
                                    <Card>
                                        <h3 className="text-lg font-semibold text-heading mb-4 flex items-center gap-2">
                                            <ExternalLink className="w-5 h-5 text-accent" />
                                            Related Documentation
                                        </h3>
                                        <ul className="space-y-2">
                                            {result.relatedDocs.map((doc, index) => (
                                                <li key={index}>
                                                    <a
                                                        href={doc}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-accent hover:text-accent-dark flex items-center gap-2 hover:underline"
                                                    >
                                                        <ExternalLink className="w-4 h-4" />
                                                        <span className="text-sm break-all">{doc}</span>
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                    </Card>
                                )}
                            </>
                        ) : (
                            <Card className="h-full flex items-center justify-center">
                                <div className="text-center text-body py-20">
                                    <Bug className="w-16 h-16 mx-auto mb-4 opacity-20" />
                                    <p className="text-lg">Paste your stack trace and click "Debug Error" to get started</p>
                                    <p className="text-sm mt-2">Works with all Java exceptions and framework-specific errors</p>
                                </div>
                            </Card>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ErrorResolver;
