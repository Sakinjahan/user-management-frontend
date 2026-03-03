
import React from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 glass-card border-b border-slate-200 py-4 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-xl text-white shadow-lg shadow-indigo-200">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">ZenTask AI</h1>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-widest">Powered by Gemini</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 bg-indigo-50 px-3 py-1.5 rounded-full text-indigo-600 text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            <span>AI Assistant Online</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white overflow-hidden shadow-sm">
            <img src="https://picsum.photos/100/100" alt="Avatar" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
