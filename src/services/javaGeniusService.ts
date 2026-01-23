import api from './api';

export interface GenerateProjectRequest {
    prompt: string;
    javaVersion: '17' | '21';
}

export interface ProjectFile {
    path: string;
    content: string;
}

export interface AnalyzeCodeRequest {
    codeSnippet?: string;
    files?: ProjectFile[];
}

export interface AnalyzeCodeResponse {
    summary: string;
    score: number; // 1.0 to 5.0
    suggestions: string[];
    refactoredCode: string;
    metrics: {
        timeComplexity: string;
        spaceComplexity: string;
        securityIssues: number;
        codeSmells: number;
    };
}

export interface DebugRequest {
    stackTrace: string;
    context?: string;
}

export interface DebugResponse {
    rootCause: string;
    explanation: string;
    fix: string;
    preventionTips: string[];
    relatedDocs: string[];
}

export interface HealthResponse {
    status: 'UP' | 'DOWN';
    aiService: 'AVAILABLE' | 'UNAVAILABLE';
    timestamp: string;
}

const javaGeniusService = {
    /**
     * Generate a Spring Boot project based on natural language description
     * Returns a Blob for download
     */
    async generateProject(request: GenerateProjectRequest): Promise<Blob> {
        const response = await api.post('/generator/project', request, {
            responseType: 'blob',
        });
        return response.data;
    },

    /**
     * Analyze Java code for performance, security, and quality issues
     * Supports core Java, Spring, Spring Boot, and other Java frameworks
     */
    async analyzeCode(request: AnalyzeCodeRequest): Promise<AnalyzeCodeResponse> {
        const response = await api.post<AnalyzeCodeResponse>('/assistant/analyze', request);
        return response.data;
    },

    /**
     * Debug Java stack traces and exceptions
     * Provides root cause analysis and code fixes
     */
    async debugError(request: DebugRequest): Promise<DebugResponse> {
        const response = await api.post<DebugResponse>('/assistant/debug', request);
        return response.data;
    },

    /**
     * Check health status of backend and AI service
     */
    async checkHealth(): Promise<HealthResponse> {
        const response = await api.get<HealthResponse>('/health');
        return response.data;
    },
};

export default javaGeniusService;
