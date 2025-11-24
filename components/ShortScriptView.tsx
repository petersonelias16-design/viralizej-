import React, { useState, useEffect } from 'react';
import { ScrollText, Loader2, ArrowRight, Copy, Check, Scissors, Mic, Monitor, Hash } from 'lucide-react';
import { NICHES } from '../constants';
import { generateShortScript } from '../services/geminiService';
import { ShortScriptResult } from '../types';

export const ShortScriptView: React.FC = () => {
  const [niche, setNiche] = useState(NICHES[0]);
  const [promise, setPromise] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ShortScriptResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let interval: any;
    if (isLoading) {
      setProgress(0);
      interval = setInterval(() => {
        setProgress((prev) => {
          const increment = Math.random() * (prev > 80 ? 2 : 10);
          return Math.min(prev + increment, 98);
        });
      }, 300);
    } else {
      setProgress(100);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!promise.trim()) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const content = await generateShortScript(niche, promise);
      
      const newResult: ShortScriptResult = {
        id: crypto.randomUUID(),
        timestamp: Date.now(),
        niche,
        promise,
        content
      };

      setResult(newResult);
    } catch (err: any) {
      setError("Erro ao gerar roteiro. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <div className="mb-8 text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-brand-900/50 to-purple-900/50 border border-brand-500/30 text-brand-300 text-xs font-bold mb-4 uppercase tracking-wider">
          <ScrollText className="w-3 h-3" />
          Plano Pro Liberado
        </div>
        <h2 className="text-3xl font-display font-bold text-white mb-2">Roteiros Ultra-Curtos</h2>
        <p className="text-zinc-400">Gere roteiros de 8 a 18 segundos focados em retenção máxima.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Input Column */}
        <div className="lg:col-span-5 space-y-6">
          <form onSubmit={handleSubmit} className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl shadow-xl space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">Seu Nicho</label>
              <div className="relative">
                <select 
                  value={niche} 
                  onChange={(e) => setNiche(e.target.value)}
                  disabled={isLoading}
                  className="w-full bg-zinc-950 border border-zinc-700 text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none appearance-none disabled:opacity-50"
                >
                  {NICHES.map(n => <option key={n} value={n}>{n}</option>)}
                </select>
                <div className="absolute right-4 top-3.5 pointer-events-none text-zinc-500">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/></svg>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">Promessa ou Valor do Vídeo</label>
              <textarea 
                value={promise}
                onChange={(e) => setPromise(e.target.value)}
                disabled={isLoading}
                placeholder="Ex: Ensinar como fazer um café perfeito em casa sem máquina cara..."
                className="w-full bg-zinc-950 border border-zinc-700 text-white rounded-xl px-4 py-3 h-32 resize-none focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none placeholder-zinc-600 custom-scrollbar disabled:opacity-50"
              />
            </div>

            <button 
              type="submit" 
              disabled={isLoading || !promise.trim()}
              className={`w-full font-bold py-4 rounded-xl transition-all shadow-[0_0_20px_rgba(124,58,237,0.3)] flex items-center justify-center gap-2 group relative overflow-hidden ${
                isLoading 
                  ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed border border-zinc-700' 
                  : 'bg-brand-600 hover:bg-brand-500 text-white hover:shadow-[0_0_30px_rgba(124,58,237,0.5)]'
              }`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span className="relative z-10">Criando Roteiro...</span>
                  <div className="absolute bottom-0 left-0 h-1 bg-brand-400 transition-all duration-300" style={{ width: `${progress}%` }}></div>
                </>
              ) : (
                <>
                  <ScrollText className="w-5 h-5" />
                  Gerar Roteiro (8-18s)
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/30 text-red-200 rounded-xl text-center text-sm">
              {error}
            </div>
          )}
        </div>

        {/* Results Column */}
        <div className="lg:col-span-7 space-y-6">
          {!result && !isLoading && (
            <div className="h-full flex flex-col items-center justify-center text-zinc-600 border-2 border-dashed border-zinc-800/50 rounded-2xl bg-zinc-900/20 min-h-[400px]">
              <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mb-4">
                 <ScrollText className="w-8 h-8 opacity-20" />
              </div>
              <p className="text-sm font-medium">Preencha ao lado para gerar seu roteiro.</p>
            </div>
          )}

          {result && (
            <div className="space-y-6 animate-fade-in">
              {/* Spoken Script */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-zinc-700 transition-colors">
                <div className="bg-zinc-950/50 px-5 py-3 border-b border-zinc-800 flex justify-between items-center">
                  <div className="flex items-center gap-2 text-brand-400">
                    <Mic className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">Roteiro Falado (Locução)</span>
                  </div>
                  <button onClick={() => copyToClipboard(result.content.spokenScript, 'spoken')} className="text-zinc-500 hover:text-white transition-colors">
                    {copiedField === 'spoken' ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                <div className="p-6">
                  <p className="text-lg text-white font-medium leading-relaxed font-display">
                    "{result.content.spokenScript}"
                  </p>
                </div>
              </div>

              {/* On Screen Text & Editing - Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-zinc-700 transition-colors flex flex-col">
                  <div className="bg-zinc-950/50 px-5 py-3 border-b border-zinc-800 flex justify-between items-center">
                    <div className="flex items-center gap-2 text-blue-400">
                      <Monitor className="w-4 h-4" />
                      <span className="text-xs font-bold uppercase tracking-wider">Texto na Tela</span>
                    </div>
                  </div>
                  <div className="p-5 flex-1 bg-zinc-900">
                    <ul className="space-y-3">
                      {result.content.onScreenText.map((text, idx) => (
                        <li key={idx} className="flex items-start gap-3 bg-zinc-950 p-3 rounded-lg border border-zinc-800/50">
                          <span className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-900/30 text-blue-400 flex items-center justify-center text-xs font-bold mt-0.5">{idx + 1}</span>
                          <span className="text-zinc-200 text-sm font-semibold">{text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-zinc-700 transition-colors flex flex-col">
                  <div className="bg-zinc-950/50 px-5 py-3 border-b border-zinc-800 flex justify-between items-center">
                    <div className="flex items-center gap-2 text-yellow-400">
                      <Scissors className="w-4 h-4" />
                      <span className="text-xs font-bold uppercase tracking-wider">Edição Rápida</span>
                    </div>
                  </div>
                  <div className="p-5 flex-1 text-sm text-zinc-400 leading-relaxed italic bg-zinc-900/50">
                    {result.content.editingInstructions}
                  </div>
                </div>
              </div>

              {/* Caption */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-zinc-700 transition-colors">
                <div className="bg-zinc-950/50 px-5 py-3 border-b border-zinc-800 flex justify-between items-center">
                  <div className="flex items-center gap-2 text-zinc-400">
                    <span className="text-xs font-bold uppercase tracking-wider">Legenda</span>
                  </div>
                  <button onClick={() => copyToClipboard(result.content.caption, 'caption')} className="text-zinc-500 hover:text-white transition-colors">
                    {copiedField === 'caption' ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                <div className="p-5 bg-zinc-950">
                  <p className="text-zinc-300 text-sm whitespace-pre-wrap">{result.content.caption}</p>
                </div>
              </div>

              {/* Hashtags */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-zinc-700 transition-colors">
                 <div className="bg-zinc-950/50 px-5 py-3 border-b border-zinc-800 flex justify-between items-center">
                  <div className="flex items-center gap-2 text-purple-400">
                    <Hash className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">Hashtags</span>
                  </div>
                  <button onClick={() => copyToClipboard(result.content.hashtags.join(' '), 'tags')} className="text-zinc-500 hover:text-white transition-colors">
                    {copiedField === 'tags' ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                <div className="p-5 flex flex-wrap gap-2">
                  {result.content.hashtags.map((tag, idx) => (
                    <span key={idx} className="text-xs font-medium bg-purple-900/20 text-purple-300 px-2 py-1 rounded border border-purple-500/20">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          )}
        </div>
      </div>
    </div>
  );
};