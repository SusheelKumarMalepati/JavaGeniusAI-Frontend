import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { Code2, Search, Bug, Sparkles, Menu, X, HelpCircle, User } from 'lucide-react';
import ProjectGenerator from './modules/ProjectGenerator';
import CodeAnalyzer from './modules/CodeAnalyzer';
import ErrorResolver from './modules/ErrorResolver';
import HelpModal from './components/HelpModal';
import Footer from './components/Footer';
import './index.css';

type Tab = 'generator' | 'analyzer' | 'debugger';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('generator');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false);

  const tabs = [
    { id: 'generator' as Tab, label: 'Project Generator', icon: Sparkles, desc: 'Generate Spring Boot apps' },
    { id: 'analyzer' as Tab, label: 'Code Analyzer', icon: Search, desc: 'Analyze & optimize code' },
    { id: 'debugger' as Tab, label: 'Error Resolver', icon: Bug, desc: 'Debug stack traces' },
  ];

  return (
    <div className="flex h-screen bg-gradient-to-br from-primary via-primary-light to-primary overflow-hidden">

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-card rounded-lg border border-accent/20 text-white shadow-lg"
      >
        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar */}
      <aside className={`
        fixed md:static inset-y-0 left-0 z-40 w-72 bg-card/95 backdrop-blur-xl border-r border-border/50 transform transition-transform duration-300 ease-in-out flex flex-col
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        {/* Logo Area */}
        <div className="p-6 border-b border-border/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent/20 rounded-xl flex items-center justify-center border border-accent/30">
              <Code2 className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white font-heading">JavaGenius AI</h1>
              <p className="text-[10px] text-accent font-medium tracking-wider uppercase">Build • Analyze • Debug</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <div className="text-xs font-semibold text-body uppercase tracking-wider mb-4 px-2">Tools</div>
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden ${isActive
                  ? 'bg-accent/10 text-white border border-accent/20 shadow-lg shadow-accent/5'
                  : 'text-body hover:bg-white/5 hover:text-white border border-transparent'
                  }`}
              >
                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent rounded-r-full" />
                )}
                <Icon className={`w-5 h-5 transition-colors ${isActive ? 'text-accent' : 'group-hover:text-accent'}`} />
                <div className="text-left">
                  <div className="font-medium text-sm">{tab.label}</div>
                  <div className={`text-[10px] transition-colors ${isActive ? 'text-accent/80' : 'text-body group-hover:text-body/80'}`}>
                    {tab.desc}
                  </div>
                </div>
              </button>
            );
          })}
        </nav>

        {/* Footer / User Area */}
        <div className="p-4 border-t border-border/50 bg-black/20">
          <div className="flex flex-col gap-2">
            <a
              href="https://susheelmalepati-portfolio.me"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-4 py-2 rounded-lg text-body hover:text-white hover:bg-white/5 transition-colors text-sm"
            >
              <User className="w-4 h-4" />
              About Developer
            </a>
            <button
              onClick={() => setIsHelpModalOpen(true)}
              className="flex items-center gap-3 px-4 py-2 rounded-lg text-body hover:text-white hover:bg-white/5 transition-colors text-sm"
            >
              <HelpCircle className="w-4 h-4" />
              Help & Documentation
            </button>
          </div>
          <div className="mt-4 pt-4 border-t border-border/30 flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-accent to-blue-500 flex items-center justify-center text-white text-xs font-bold">
              AI
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-white truncate">JavaGenius</div>
              <div className="text-xs text-accent truncate">Free Plan</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-hidden flex flex-col min-w-0">
        <div className="flex-1 overflow-y-auto scroll-smooth">
          <div className="min-h-full flex flex-col">
            <div className="flex-1">
              {activeTab === 'generator' && <ProjectGenerator />}
              {activeTab === 'analyzer' && <CodeAnalyzer />}
              {activeTab === 'debugger' && <ErrorResolver />}
            </div>
            <Footer />
          </div>
        </div>
      </main>

      {/* Help Modal */}
      <HelpModal isOpen={isHelpModalOpen} onClose={() => setIsHelpModalOpen(false)} />

      {/* Toast Notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#0F1A2A',
            color: '#fff',
            border: '1px solid rgba(0, 217, 163, 0.2)',
          },
          success: {
            iconTheme: {
              primary: '#00D9A3',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#EF4444',
              secondary: '#fff',
            },
          },
        }}
      />
    </div>
  );
}

export default App;
