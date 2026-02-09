import React, { useState } from 'react';
import { LayoutDashboard, Leaf, MessageSquare, UploadCloud, Activity } from 'lucide-react';
import InputSection from './components/InputSection';
import Dashboard from './components/Dashboard';
import ChatInterface from './components/ChatInterface';
import { AnalysisResult } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'input' | 'dashboard' | 'chat'>('input');
  const [analysisData, setAnalysisData] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Determine if tabs should be disabled
  const isDashboardDisabled = !analysisData;
  const isChatDisabled = !analysisData;

  const handleAnalysisComplete = (data: AnalysisResult) => {
    setAnalysisData(data);
    setActiveTab('dashboard');
    setIsAnalyzing(false);
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col shadow-xl z-20 hidden md:flex">
        <div className="p-6 flex items-center gap-3 border-b border-slate-700">
          <div className="bg-emerald-500 p-2 rounded-lg">
            <Leaf className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">EcoStream</h1>
            <p className="text-xs text-slate-400">Industrial Optimizer</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <button
            onClick={() => setActiveTab('input')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activeTab === 'input' 
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/20' 
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <UploadCloud size={20} />
            <span className="font-medium">Input & Analyze</span>
          </button>

          <button
            onClick={() => !isDashboardDisabled && setActiveTab('dashboard')}
            disabled={isDashboardDisabled}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activeTab === 'dashboard' 
                ? 'bg-emerald-600 text-white shadow-lg' 
                : 'text-slate-300 hover:bg-slate-800'
            } ${isDashboardDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <LayoutDashboard size={20} />
            <span className="font-medium">Results Dashboard</span>
          </button>

          <button
            onClick={() => !isChatDisabled && setActiveTab('chat')}
            disabled={isChatDisabled}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              activeTab === 'chat' 
                ? 'bg-emerald-600 text-white shadow-lg' 
                : 'text-slate-300 hover:bg-slate-800'
            } ${isChatDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <MessageSquare size={20} />
            <span className="font-medium">Expert Chat</span>
          </button>
        </nav>

        <div className="p-6 border-t border-slate-700">
          <div className="flex items-center gap-2 text-slate-400 text-sm">
            <Activity size={16} />
            <span>System Status: Online</span>
          </div>
          <div className="mt-2 text-xs text-slate-500">
            Powered by Gemini 3.0
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Mobile Header */}
        <header className="md:hidden bg-slate-900 text-white p-4 flex items-center justify-between shadow-md">
           <div className="flex items-center gap-2">
            <div className="bg-emerald-500 p-1.5 rounded">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold">EcoStream</span>
          </div>
          <div className="flex gap-4">
             <button onClick={() => setActiveTab('input')} className={activeTab === 'input' ? 'text-emerald-400' : 'text-slate-400'}><UploadCloud size={20}/></button>
             <button disabled={isDashboardDisabled} onClick={() => setActiveTab('dashboard')} className={activeTab === 'dashboard' ? 'text-emerald-400' : 'text-slate-400'}><LayoutDashboard size={20}/></button>
             <button disabled={isChatDisabled} onClick={() => setActiveTab('chat')} className={activeTab === 'chat' ? 'text-emerald-400' : 'text-slate-400'}><MessageSquare size={20}/></button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-auto bg-slate-50 p-4 md:p-8">
          {activeTab === 'input' && (
            <InputSection 
              onAnalysisComplete={handleAnalysisComplete}
              isAnalyzing={isAnalyzing}
              setIsAnalyzing={setIsAnalyzing}
            />
          )}
          {activeTab === 'dashboard' && analysisData && (
            <Dashboard data={analysisData} />
          )}
          {activeTab === 'chat' && analysisData && (
            <ChatInterface contextData={analysisData} />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;