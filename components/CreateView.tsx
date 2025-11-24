import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Loader2, ArrowRight } from 'lucide-react';
import { NICHES, TONES, PLACEHOLDERS } from '../constants';
import { generateViralContent } from '../services/geminiService';
import { GeneratedResult } from '../types';
import { ResultCard } from './ResultCard';

interface CreateViewProps {
  onSave: (result: GeneratedResult) => void;
}

export const CreateView: React.FC<CreateViewProps> = ({ onSave }) => {
  const [niche, setNiche] = useState(NICHES[0]);
  const [tone, setTone] = useState(TONES[0]);
  const [topic, setTopic] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<GeneratedResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const loadingMessages = [
    "Analisando tendências do nicho...",
    "Identificando padrões virais...",
    "Escrevendo hooks de alta retenção...",
    "Otimizando roteiros para o algoritmo...",
    "Aplicando técnicas de neurocopywriting...",
    "Finalizando estratégia..."
  ];

  useEffect(() => {
    let stepInterval: any;
    let progressInterval: any;

    if (isLoading) {
      setLoadingStep(0);
      setProgress(0);
      
      // Rotate messages every 1.2s
      stepInterval = setInterval(() => {
        setLoadingStep((prev) => (prev + 1) % loadingMessages.length);
      }, 1200);

      // Progress animation (simulating ~4-5s generation time)
      const startTime = Date.now();
      progressInterval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        // Logarithmic progression that slows down as it approaches 95%
        const target = 95 * (1 - Math.exp(-elapsed / 2500));
        setProgress((prev) => Math.max(prev, target));
      }, 50);
    } else {
      setProgress(100);
    }
    
    return () => {
      clearInterval(stepInterval);
      clearInterval(progressInterval);
    };
  }, [isLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const contents = await generateViralContent(niche, topic, tone);
      
      const newResult: GeneratedResult = {
        id: crypto.randomUUID(),
        timestamp: Date.now(),
        niche,
        topic,
        tone,
        contents
      };

      setResult(newResult);
      onSave(newResult);

      // Scroll to results
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);

    } catch (err: any) {
      setError("Ocorreu um erro ao gerar o conteúdo. Verifique sua conexão ou tente um tópico diferente.");
    } finally {
      setIsLoading(false);
    }
  };

  const randomPlaceholder = PLACEHOLDERS[Math.floor(Math.random() * PLACEHOLDERS.length)];

  return (
    <div className="max-w-3xl mx-auto w-full pb-20">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-display font-bold text-white mb-2">O que vamos criar hoje?</h2>
        <p className="text-zinc-400">A IA vai gerar 3 opções virais em segundos.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-zinc-900 border border-zinc-800 p-6 md:p-8 rounded-2xl shadow-2xl space-y-6 relative overflow-hidden">
        {/* Decoration */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-600 via-purple-500 to-brand-600"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-300">Seu Nicho</label>
            <div className="relative">
              <select 
                value={niche} 
                onChange={(e) => setNiche(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-700 text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none appearance-none"
              >
                {NICHES.map(n => <option key={n} value={n}>{n}</option>)}
              </select>
              <div className="absolute right-4 top-3.5 pointer-events-none text-zinc-500">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/></svg>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-300">Tom de Voz</label>
            <div className="relative">
              <select 
                value={tone} 
                onChange={(e) => setTone(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-700 text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none appearance-none"
              >
                {TONES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
              <div className="absolute right-4 top-3.5 pointer-events-none text-zinc-500">
                 <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/></svg>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-300">Sobre o que é o vídeo?</label>
          <input 
            type="text" 
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder={randomPlaceholder}
            className="w-full bg-zinc-950 border border-zinc-700 text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none placeholder-zinc-600"
          />
        </div>

        <button 
          type="submit" 
          disabled={isLoading || !topic}
          className={`w-full font-bold rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(124,58,237,0.3)] group relative overflow-hidden ${
            isLoading 
              ? 'bg-zinc-900 cursor-wait border border-zinc-700' 
              : 'bg-brand-600 hover:bg-brand-500 hover:shadow-[0_0_30px_rgba(124,58,237,0.5)]'
          }`}
          style={{ minHeight: '68px' }}
        >
          {isLoading ? (
            <div className="absolute inset-0 flex flex-col justify-center px-6 w-full">
               <div className="flex justify-between items-center mb-2">
                 <span className="text-xs font-bold text-brand-400 animate-pulse uppercase tracking-wider">
                    {loadingMessages[loadingStep]}
                 </span>
                 <span className="text-xs font-mono text-zinc-500 font-medium">{Math.round(progress)}%</span>
               </div>
               <div className="w-full bg-zinc-950 rounded-full h-1.5 overflow-hidden border border-zinc-800/50">
                  <div 
                     className="h-full bg-gradient-to-r from-brand-600 via-purple-500 to-brand-400 transition-all duration-300 ease-out relative"
                     style={{ width: `${progress}%` }}
                  >
                     <div className="absolute inset-0 bg-white/20"></div>
                  </div>
               </div>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2">
               <Sparkles className="w-5 h-5 fill-white" />
               <span className="text-white text-lg">Gerar Conteúdo Viral</span>
               <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-1 transition-transform" />
            </div>
          )}
        </button>
      </form>

      {error && (
        <div className="mt-6 p-4 bg-red-500/10 border border-red-500/30 text-red-200 rounded-xl text-center text-sm">
          {error}
        </div>
      )}

      <div ref={resultsRef} className="mt-12 space-y-8">
        {result && (
          <div className="space-y-8 animate-fade-in">
             <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                <h3 className="text-xl font-display font-semibold text-white">Resultados Gerados</h3>
                <span className="text-xs text-zinc-500 font-mono bg-zinc-900 px-2 py-1 rounded">IA-GENERATED</span>
             </div>
             
             <div className="grid gap-8">
               {result.contents.map((content, idx) => (
                 <ResultCard key={idx} content={content} index={idx} />
               ))}
             </div>

             <div className="text-center pt-8 text-zinc-500 text-sm">
                Gostou? Salve no histórico ou gere novos tópicos.
             </div>
          </div>
        )}
      </div>
    </div>
  );
};