import { create } from 'zustand';

interface AppState {
    // Loading states
    isGenerating: boolean;
    isAnalyzing: boolean;
    isDebugging: boolean;

    // Set loading states
    setGenerating: (loading: boolean) => void;
    setAnalyzing: (loading: boolean) => void;
    setDebugging: (loading: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
    // Initial state
    isGenerating: false,
    isAnalyzing: false,
    isDebugging: false,

    // Actions
    setGenerating: (loading) => set({ isGenerating: loading }),
    setAnalyzing: (loading) => set({ isAnalyzing: loading }),
    setDebugging: (loading) => set({ isDebugging: loading }),
}));
