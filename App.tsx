import React, { useState } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { PromptEditor } from './components/PromptEditor';
import { ComparisonView } from './components/ComparisonView';
import { AppStatus } from './types';
import { generateLandscapeDesign } from './services/geminiService';
import { AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [file, setFile] = useState<File | null>(null);
  const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  const handleImageSelected = (selectedFile: File) => {
    setFile(selectedFile);
    // Create a preview URL immediately
    const url = URL.createObjectURL(selectedFile);
    setOriginalImageUrl(url);
    setStatus(AppStatus.IDLE);
    setGeneratedImageUrl(null);
    setError(null);
  };

  const handleGenerate = async () => {
    if (!file || !prompt.trim()) return;

    setStatus(AppStatus.GENERATING);
    setError(null);

    try {
      const resultImageUrl = await generateLandscapeDesign(file, prompt);
      setGeneratedImageUrl(resultImageUrl);
      setStatus(AppStatus.SUCCESS);
    } catch (err) {
      console.error(err);
      setError("Failed to generate design. Please ensure your prompt is clear and the image is valid.");
      setStatus(AppStatus.ERROR);
    }
  };

  const handleReset = () => {
    setFile(null);
    setOriginalImageUrl(null);
    setGeneratedImageUrl(null);
    setPrompt("");
    setStatus(AppStatus.IDLE);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />
      
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          
          {/* Hero Section / Intro */}
          {status === AppStatus.IDLE && !originalImageUrl && (
            <div className="p-8 md:p-12 text-center border-b border-slate-100 bg-gradient-to-b from-white to-slate-50">
              <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
                Transform Your Outdoor Space
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Upload a photo of your backyard, tell us your vision, and watch as AI generates a professional landscape design in seconds.
              </p>
            </div>
          )}

          <div className="p-6 md:p-10">
            {error && (
              <div className="mb-6 bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3 text-red-700">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <p>{error}</p>
              </div>
            )}

            {status === AppStatus.SUCCESS && generatedImageUrl && originalImageUrl ? (
              <ComparisonView 
                originalImage={originalImageUrl}
                generatedImage={generatedImageUrl}
                onReset={handleReset}
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                <div className="space-y-6">
                  <ImageUploader 
                    onImageSelected={handleImageSelected} 
                    selectedImage={originalImageUrl} 
                  />
                  {originalImageUrl && (
                      <div className="bg-green-50 text-green-800 px-4 py-3 rounded-lg text-sm flex items-start gap-2">
                        <span className="font-bold">✓</span>
                        Photo loaded. Ready for your instructions.
                      </div>
                  )}
                </div>
                
                <div className="h-full">
                  <PromptEditor 
                    prompt={prompt} 
                    setPrompt={setPrompt} 
                    onGenerate={handleGenerate}
                    isGenerating={status === AppStatus.GENERATING}
                    canGenerate={!!originalImageUrl && prompt.length > 10}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer info */}
        <div className="mt-8 text-center text-slate-400 text-sm">
          <p>© {new Date().getFullYear()} DreamScape AI. Design safely and verify with local professionals.</p>
        </div>
      </main>
    </div>
  );
};

export default App;
