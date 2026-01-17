import React from 'react';
import { Leaf, Trees } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-green-600 p-2 rounded-lg">
            <Trees className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold text-slate-800 tracking-tight">DreamScape AI</span>
        </div>
        <nav className="hidden md:flex gap-6">
          <a href="#" className="text-slate-600 hover:text-green-600 text-sm font-medium transition-colors">How it works</a>
          <a href="#" className="text-slate-600 hover:text-green-600 text-sm font-medium transition-colors">Examples</a>
        </nav>
      </div>
    </header>
  );
};
