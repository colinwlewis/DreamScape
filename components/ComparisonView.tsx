import React from 'react';
import { Download, ArrowRight, RefreshCcw } from 'lucide-react';

interface ComparisonViewProps {
  originalImage: string;
  generatedImage: string;
  onReset: () => void;
}

export const ComparisonView: React.FC<ComparisonViewProps> = ({ 
  originalImage, 
  generatedImage, 
  onReset 
}) => {
  
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = 'dreamscape-design.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full animate-fade-in space-y-6">
       <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-800">Design Proposal</h2>
          <div className="flex gap-2">
            <button 
                onClick={onReset}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
            >
                <RefreshCcw className="w-4 h-4" />
                New Design
            </button>
            <button 
                onClick={handleDownload}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors shadow-sm"
            >
                <Download className="w-4 h-4" />
                Download
            </button>
          </div>
       </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Original */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm text-slate-500 font-medium">
            <span>Before</span>
          </div>
          <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-sm relative group">
             <img 
                src={originalImage} 
                alt="Original" 
                className="w-full h-full object-cover"
             />
             <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-medium">
                Original
             </div>
          </div>
        </div>

        {/* Generated */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm text-green-600 font-medium">
            <span>After (AI Generated)</span>
          </div>
           <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-slate-100 border-2 border-green-500 shadow-lg relative group ring-4 ring-green-500/10">
             <img 
                src={generatedImage} 
                alt="Generated Design" 
                className="w-full h-full object-cover"
             />
             <div className="absolute top-4 left-4 bg-green-600/90 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                DreamScape
             </div>
          </div>
        </div>
      </div>
      
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start gap-3">
        <div className="bg-blue-100 p-1.5 rounded-full mt-0.5">
            <ArrowRight className="w-4 h-4 text-blue-600" />
        </div>
        <div>
            <h4 className="text-sm font-semibold text-blue-800">Pro Tip</h4>
            <p className="text-sm text-blue-600 mt-1">
                Not quite right? Try adjusting your description to be more specific about materials (e.g., "red brick") or plant types (e.g., "tall ornamental grasses").
            </p>
        </div>
      </div>
    </div>
  );
};
