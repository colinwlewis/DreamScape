import React from 'react';
import { Wand2 } from 'lucide-react';

interface PromptEditorProps {
  prompt: string;
  setPrompt: (value: string) => void;
  onGenerate: () => void;
  isGenerating: boolean;
  canGenerate: boolean;
}

export const PromptEditor: React.FC<PromptEditorProps> = ({ 
  prompt, 
  setPrompt, 
  onGenerate, 
  isGenerating,
  canGenerate
}) => {
  return (
    <div className="w-full flex flex-col h-full">
      <label className="block text-sm font-medium text-slate-700 mb-2">
        2. Describe the Transformation
      </label>
      <div className="relative flex-grow">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., Add a flagstone patio with a fire pit, surround with native drought-tolerant plants and modern fencing."
          className="w-full h-32 md:h-40 p-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none text-slate-700 placeholder-slate-400"
          disabled={isGenerating}
        />
      </div>
      
      <div className="mt-4">
        <button
          onClick={onGenerate}
          disabled={!canGenerate || isGenerating}
          className={`w-full flex items-center justify-center gap-2 py-3 px-4 border border-transparent rounded-xl text-base font-medium text-white shadow-sm transition-all
            ${!canGenerate || isGenerating 
              ? 'bg-slate-400 cursor-not-allowed' 
              : 'bg-green-600 hover:bg-green-700 hover:shadow-lg active:scale-[0.98]'
            }`}
        >
          {isGenerating ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Designing...
            </>
          ) : (
            <>
              <Wand2 className="w-5 h-5" />
              Generate Design
            </>
          )}
        </button>
        <p className="mt-2 text-xs text-slate-500 text-center">
          Powered by Gemini 2.5 Flash Image
        </p>
      </div>
    </div>
  );
};
