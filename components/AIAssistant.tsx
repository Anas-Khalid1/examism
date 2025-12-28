
import React, { useState } from 'react';
import { Sparkles, X, Loader2 } from 'lucide-react';
import { getDashboardAnalysis } from '../services/geminiService';

interface AIAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ isOpen, onClose }) => {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    const result = await getDashboardAnalysis({});
    setAnalysis(result || "No analysis available.");
    setLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out border-l border-gray-200 flex flex-col">
      <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-indigo-50">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-600" />
          <h2 className="font-bold text-gray-900">AI Financial Analyst</h2>
        </div>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {!analysis && !loading && (
          <div className="text-center py-10 space-y-4">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto">
              <Sparkles className="w-8 h-8 text-indigo-600" />
            </div>
            <p className="text-gray-600 text-sm">
              Click the button below to generate a deep AI-powered analysis of your current dashboard data.
            </p>
            <button 
              onClick={handleAnalyze}
              className="bg-indigo-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
            >
              Analyze Dashboard
            </button>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-20 space-y-3">
            <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
            <p className="text-sm font-medium text-gray-500 italic">Gemini is thinking...</p>
          </div>
        )}

        {analysis && !loading && (
          <div className="prose prose-sm text-gray-700 space-y-4">
            <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100">
              <h3 className="text-indigo-900 font-bold mb-2">Key Insights</h3>
              <div className="whitespace-pre-line leading-relaxed text-sm">
                {analysis}
              </div>
            </div>
            <button 
              onClick={handleAnalyze}
              className="w-full border-2 border-indigo-100 text-indigo-600 py-2 rounded-lg font-medium hover:bg-indigo-50 transition-colors text-sm"
            >
              Refresh Analysis
            </button>
          </div>
        )}
      </div>
      
      <div className="p-4 bg-gray-50 border-t border-gray-100 text-[10px] text-gray-400 text-center">
        Powered by Google Gemini API
      </div>
    </div>
  );
};

export default AIAssistant;
