import React, { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { analyzeContent } from '../services/geminiService';
import { AnalysisResult, HistoryItem } from '../types';
import { ResultCard } from '../components/ResultCard';

interface ScannerProps {
  onScanComplete: (item: HistoryItem) => void;
}

export const Scanner: React.FC<ScannerProps> = ({ onScanComplete }) => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setResult(null);

    try {
      const analysis = await analyzeContent(input);
      setResult(analysis);
      
      const historyItem: HistoryItem = {
        ...analysis,
        id: crypto.randomUUID(),
        originalContent: input,
        type: input.includes('http') ? 'link' : 'text'
      };
      
      onScanComplete(historyItem);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 flex flex-col items-center min-h-[calc(100vh-6rem)] md:min-h-[calc(100vh-2rem)] justify-center">
      
      {!result && (
        <div className="text-center mb-8 md:mb-16 animate-in fade-in zoom-in duration-1000 mt-[-4rem] md:mt-0">
          <h1 className="text-4xl md:text-6xl font-thin text-white tracking-tight mb-4 md:mb-6 leading-tight">
            Is it <span className="text-accent-glow font-normal">safe?</span>
          </h1>
          <p className="text-lg md:text-xl text-text-muted font-light max-w-xl mx-auto leading-relaxed px-4">
            Paste a link or message. We'll take a look for you.
          </p>
        </div>
      )}

      <div className={`w-full max-w-2xl transition-all duration-700 ${result ? 'mb-8 md:mb-12' : 'mb-0'}`}>
        <form onSubmit={handleScan} className="relative group">
          <div className="absolute inset-y-0 left-0 pl-5 md:pl-6 flex items-center pointer-events-none">
            {loading ? (
              <Loader2 className="animate-spin text-accent-cyan" size={20} />
            ) : (
              <Search className="text-text-muted group-focus-within:text-accent-cyan transition-colors" size={20} />
            )}
          </div>
          <input
            type="text"
            className="block w-full pl-12 md:pl-16 pr-24 md:pr-32 py-4 md:py-6 bg-bg-card border border-white/10 rounded-full text-base md:text-xl text-white placeholder-text-muted/50 focus:outline-none focus:border-accent-cyan/50 focus:ring-4 focus:ring-accent-cyan/10 transition-all shadow-2xl"
            placeholder="Paste here..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="absolute right-2 top-2 bottom-2 md:right-3 md:top-3 md:bottom-3 bg-accent-cyan hover:bg-accent-glow text-bg-main font-semibold px-5 md:px-8 rounded-full transition-all disabled:opacity-0 disabled:scale-90 text-sm md:text-base"
          >
            Check
          </button>
        </form>
      </div>

      {result && (
        <div className="w-full max-w-3xl pb-20 md:pb-0">
          <ResultCard result={result} />
          
          <div className="mt-8 md:mt-12 text-center">
            <button 
              onClick={() => {
                setResult(null);
                setInput('');
              }}
              className="text-text-muted hover:text-white font-light text-sm transition-colors py-2 px-4"
            >
              Check something else
            </button>
          </div>
        </div>
      )}
    </div>
  );
};