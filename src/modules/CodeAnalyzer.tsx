import React, { useState, useRef } from 'react';
import { Search, Copy, CheckCircle2, AlertCircle, TrendingUp, Shield, Code2, FolderOpen, File } from 'lucide-react';
import toast from 'react-hot-toast';
import Card from '../components/Card';
import Button from '../components/Button';
import CodeEditor from '../components/CodeEditor';
import { useAppStore } from '../store/useAppStore';
import javaGeniusService, { type ProjectFile } from '../services/javaGeniusService';
import type { AnalyzeCodeResponse } from '../services/javaGeniusService';

const CodeAnalyzer: React.FC = () => {
    const [mode, setMode] = useState<'single' | 'project'>('single');
    const [code, setCode] = useState('');
    const [projectFiles, setProjectFiles] = useState<ProjectFile[]>([]);
    const [selectedFile, setSelectedFile] = useState<string | null>(null);
    const [result, setResult] = useState<AnalyzeCodeResponse | null>(null);
    const { isAnalyzing, setAnalyzing } = useAppStore();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFolderUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files || files.length === 0) return;

        const projectFiles: ProjectFile[] = [];

        // Supported Spring Boot file extensions
        const supportedExtensions = ['.java', '.xml', '.properties', '.yml', '.yaml', '.json', '.gradle', '.kts'];

        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            const fileName = file.name.toLowerCase();

            // Check if file has a supported extension
            const isSupported = supportedExtensions.some(ext => fileName.endsWith(ext));

            if (isSupported) {
                const content = await file.text();
                projectFiles.push({
                    path: file.webkitRelativePath || file.name,
                    content
                });
            }
        }

        if (projectFiles.length === 0) {
            toast.error('No supported files found. Looking for: .java, .xml, .properties, .yml, .yaml, .json, .gradle');
            return;
        }

        if (projectFiles.length > 50) {
            toast.error('Too many files. Maximum 50 files allowed.');
            return;
        }

        setProjectFiles(projectFiles);
        setSelectedFile(projectFiles[0].path);
        setCode(projectFiles[0].content);
        toast.success(`Loaded ${projectFiles.length} file(s)`);

    };

    const handleAnalyze = async () => {
        if (mode === 'single') {
            if (!code.trim()) {
                toast.error('Please enter some Java code to analyze');
                return;
            }

            if (code.length > 50000) {
                toast.error('Code is too long (max 50,000 characters)');
                return;
            }
        } else {
            if (projectFiles.length === 0) {
                toast.error('Please upload a project folder');
                return;
            }
        }

        setAnalyzing(true);
        const loadingToast = toast.loading('Analyzing your code...');

        try {
            const response = mode === 'single'
                ? await javaGeniusService.analyzeCode({ codeSnippet: code })
                : await javaGeniusService.analyzeCode({ files: projectFiles });

            setResult(response);
            toast.success('Analysis complete!', { id: loadingToast });
        } catch (error) {
            toast.error(error instanceof Error ? error.message : 'Failed to analyze code', {
                id: loadingToast,
            });
        } finally {
            setAnalyzing(false);
        }
    };

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        toast.success('Copied to clipboard!');
    };

    const getScoreColor = (score: number) => {
        if (score >= 4.0) return 'text-green-600';
        if (score >= 3.0) return 'text-yellow-600';
        if (score >= 2.0) return 'text-orange-600';
        return 'text-red-600';
    };

    const getScoreLabel = (score: number) => {
        if (score >= 4.5) return 'Excellent';
        if (score >= 4.0) return 'Very Good';
        if (score >= 3.0) return 'Good';
        if (score >= 2.0) return 'Needs Improvement';
        return 'Poor';
    };

    const FileTreeItem = ({ file }: { file: ProjectFile }) => {
        const isSelected = selectedFile === file.path;
        return (
            <button
                onClick={() => {
                    setSelectedFile(file.path);
                    setCode(file.content);
                }}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${isSelected
                    ? 'bg-accent/10 text-accent border border-accent/20'
                    : 'text-body hover:bg-white/5 hover:text-white'
                    }`}
            >
                <File className="w-4 h-4 flex-shrink-0" />
                <span className="truncate text-left">{file.path.split('/').pop()}</span>
            </button>
        );
    };

    return (
        <div className="min-h-full bg-gradient-to-br from-primary via-primary-light to-primary py-8 px-4 relative overflow-hidden">
            {/* Gradient Orbs */}
            <div className="absolute top-20 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center mb-12 animate-fade-in">
                    <div className="inline-flex items-center gap-2 bg-accent/20 text-accent px-4 py-2 rounded-full mb-4">
                        <Search className="w-4 h-4" />
                        <span className="text-sm font-medium">AI Code Analysis</span>
                    </div>
                    <h1 className="text-3xl font-bold text-heading mb-4 font-heading">
                        Analyze Java Code
                    </h1>
                    <p className="text-xl text-body max-w-2xl mx-auto">
                        Get instant feedback on your Java, Spring, and Spring Boot code. Analyze performance, security, and code quality.
                    </p>
                </div>

                {/* Mode Toggle */}
                <div className="flex justify-center mb-8">
                    <div className="inline-flex bg-card/50 backdrop-blur-sm rounded-lg p-1 border border-border/50">
                        <button
                            onClick={() => setMode('single')}
                            className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${mode === 'single'
                                ? 'bg-accent text-white shadow-lg'
                                : 'text-body hover:text-white'
                                }`}
                        >
                            <Code2 className="w-4 h-4 inline mr-2" />
                            Single File
                        </button>
                        <button
                            onClick={() => setMode('project')}
                            className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${mode === 'project'
                                ? 'bg-accent text-white shadow-lg'
                                : 'text-body hover:text-white'
                                }`}
                        >
                            <FolderOpen className="w-4 h-4 inline mr-2" />
                            Project
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Code Input */}
                    <div className="space-y-4 animate-slide-up">
                        <Card>
                            <h2 className="text-2xl font-semibold text-heading mb-4 flex items-center gap-2">
                                {mode === 'single' ? (
                                    <><Code2 className="w-6 h-6 text-accent" />Your Code</>
                                ) : (
                                    <><FolderOpen className="w-6 h-6 text-accent" />Your Project</>
                                )}
                            </h2>

                            {mode === 'project' && (
                                <div className="mb-4">
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        /* @ts-ignore */
                                        webkitdirectory=""
                                        directory=""
                                        multiple
                                        onChange={handleFolderUpload}
                                        className="hidden"
                                    />
                                    <Button
                                        variant="secondary"
                                        onClick={() => fileInputRef.current?.click()}
                                        className="w-full"
                                    >
                                        <FolderOpen className="w-5 h-5" />
                                        Select Project Folder
                                    </Button>
                                    {projectFiles.length > 0 && (
                                        <div className="mt-4 p-3 bg-accent/10 border border-accent/20 rounded-lg">
                                            <p className="text-sm text-accent font-medium">
                                                {projectFiles.length} Java file(s) loaded
                                            </p>
                                        </div>
                                    )}
                                </div>
                            )}

                            {mode === 'project' && projectFiles.length > 0 && (
                                <div className="mb-4 max-h-48 overflow-y-auto space-y-1 p-2 bg-primary-light/20 rounded-lg border border-border/30">
                                    {projectFiles.map((file) => (
                                        <FileTreeItem key={file.path} file={file} />
                                    ))}
                                </div>
                            )}

                            {(mode === 'single' || (mode === 'project' && projectFiles.length > 0)) && (
                                <CodeEditor
                                    value={code}
                                    onChange={setCode}
                                    height="500px"
                                    readOnly={mode === 'project'}
                                />
                            )}
                            <div className="mt-4 flex items-center justify-between text-sm text-body">
                                <span>{code.length} / 50,000 characters</span>
                            </div>
                            <Button
                                variant="primary"
                                onClick={handleAnalyze}
                                loading={isAnalyzing}
                                disabled={isAnalyzing || (mode === 'single' && !code.trim()) || (mode === 'project' && projectFiles.length === 0)}
                                className="w-full mt-4"
                            >
                                {isAnalyzing ? 'Analyzing...' : (
                                    <>
                                        <Search className="w-5 h-5" />
                                        Analyze {mode === 'project' ? 'Project' : 'Code'}
                                    </>
                                )}
                            </Button>
                        </Card>
                    </div>

                    {/* Results */}
                    <div className="space-y-4 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                        {result ? (
                            <>
                                {/* Score Card */}
                                <Card>
                                    <div className="text-center">
                                        <h3 className="text-lg font-semibold text-heading mb-4">Code Quality Score</h3>
                                        <div className={`text-6xl font-bold ${getScoreColor(result.score)} mb-2`}>
                                            {result.score.toFixed(1)}
                                            <span className="text-2xl text-body">/5.0</span>
                                        </div>
                                        <p className={`text-lg font-medium ${getScoreColor(result.score)}`}>
                                            {getScoreLabel(result.score)}
                                        </p>
                                    </div>
                                </Card>

                                {/* Metrics */}
                                <Card>
                                    <h3 className="text-lg font-semibold text-heading mb-4 flex items-center gap-2">
                                        <TrendingUp className="w-5 h-5 text-accent" />
                                        Metrics
                                    </h3>
                                    <div className="space-y-3">
                                        <div className="flex justify-between items-center">
                                            <span className="text-body">Time Complexity:</span>
                                            <span className="font-mono text-sm font-semibold text-heading">
                                                {result.metrics.timeComplexity}
                                            </span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-body">Space Complexity:</span>
                                            <span className="font-mono text-sm font-semibold text-heading">
                                                {result.metrics.spaceComplexity}
                                            </span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-body flex items-center gap-2">
                                                <Shield className="w-4 h-4" />
                                                Security Issues:
                                            </span>
                                            <span className={`font-semibold ${result.metrics.securityIssues > 0 ? 'text-red-600' : 'text-green-600'}`}>
                                                {result.metrics.securityIssues}
                                            </span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-body flex items-center gap-2">
                                                <AlertCircle className="w-4 h-4" />
                                                Code Smells:
                                            </span>
                                            <span className={`font-semibold ${result.metrics.codeSmells > 0 ? 'text-orange-600' : 'text-green-600'}`}>
                                                {result.metrics.codeSmells}
                                            </span>
                                        </div>
                                    </div>
                                </Card>

                                {/* Summary */}
                                <Card>
                                    <h3 className="text-lg font-semibold text-heading mb-3">Summary</h3>
                                    <p className="text-body leading-relaxed">{result.summary}</p>
                                </Card>

                                {/* Suggestions */}
                                {result.suggestions.length > 0 && (
                                    <Card>
                                        <h3 className="text-lg font-semibold text-heading mb-4 flex items-center gap-2">
                                            <CheckCircle2 className="w-5 h-5 text-accent" />
                                            Suggestions
                                        </h3>
                                        <ul className="space-y-2">
                                            {result.suggestions.map((suggestion, index) => (
                                                <li key={index} className="flex items-start gap-2">
                                                    <span className="text-accent mt-1">•</span>
                                                    <span className="text-body">{suggestion}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </Card>
                                )}

                                {/* Refactored Code */}
                                <Card>
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="text-lg font-semibold text-heading flex items-center gap-2">
                                            <Code2 className="w-5 h-5 text-accent" />
                                            Refactored Code
                                        </h3>
                                        <Button
                                            variant="secondary"
                                            onClick={() => copyToClipboard(result.refactoredCode)}
                                            className="text-sm py-2 px-4"
                                        >
                                            <Copy className="w-4 h-4" />
                                            Copy
                                        </Button>
                                    </div>
                                    <CodeEditor
                                        value={result.refactoredCode}
                                        onChange={() => { }}
                                        height="400px"
                                        readOnly
                                    />
                                </Card>
                            </>
                        ) : (
                            <Card className="h-full flex items-center justify-center">
                                <div className="text-center text-body py-20">
                                    <Search className="w-16 h-16 mx-auto mb-4 opacity-20" />
                                    <p className="text-lg">
                                        {mode === 'single'
                                            ? 'Enter your Java code and click "Analyze Code" to get started'
                                            : 'Upload a Spring Boot project folder and click "Analyze Project" to get started'
                                        }
                                    </p>
                                    <p className="text-sm mt-2">
                                        {mode === 'single'
                                            ? 'Supports core Java, Spring, Spring Boot, and other frameworks'
                                            : 'Supports .java, .xml, .properties, .yml, .yaml, .json, .gradle files'
                                        }
                                    </p>
                                </div>
                            </Card>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CodeAnalyzer;
