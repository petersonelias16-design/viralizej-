import React, { useState, useEffect } from 'react';
import { Scissors, Loader2, ArrowRight, Copy, Check, Film, Music, Monitor, ZoomIn, Layers } from 'lucide-react';
import { NICHES } from '../constants';
import { generateAiEditorPlan } from '../services/geminiService';
import { AiEditorResult } from '../types';

export const AiEditorView: React.FC = () => {
  const [niche, setNiche] = useState(NICHES[0]);
  const [topic, setTopic] = useState('');
  const [title, setTitle] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AiEditorResult | null>(null);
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
    if (!topic.trim() || !title.trim()) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const content = await generateAiEditorPlan(niche, topic, title);
      
      const newResult: AiEditorResult = {
        id: crypto.randomUUID(),
        timestamp: Date.now(),
        niche,
        topic,
        title,
        content
      };

      setResult(newResult);
    } catch (err: any) {
      setError("Erro ao gerar plano de edição. Tente novamente.");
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
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-blue-900/50 to-cyan-900/50 border border-blue-500/30 text-blue-300 text-xs font-bold mb-4 uppercase tracking-wider">
          <Scissors className="w-3 h-3" />
          IA Editor (Beta)
        </div>
        <h2 className="text-3xl font-display font-bold text-white mb-2">Planejador de Edição</h2>
        <p className="text-zinc-400">Instruções técnicas de edição, timeline e cortes para editores ou você mesmo.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Input Column */}
        <div className="md:col-span-1 space-y-6">
          <form onSubmit={handleSubmit} className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl shadow-xl space-y-5 sticky top-24">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">Nicho</label>
              <div className="relative">
                <select 
                  value={niche} 
                  onChange={(e) => setNiche(e.target.value)}
                  disabled={isLoading}
                  className="w-full bg-zinc-950 border border-zinc-700 text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none appearance-none disabled:opacity-50"
                >
                  {NICHES.map(n => <option key={n} value={n}>{n}</option>)}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">Tópico Central</label>
              <input 
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                disabled={isLoading}
                placeholder="Ex: Dicas de produtividade..."
                className="w-full bg-zinc-950 border border-zinc-700 text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none placeholder-zinc-600 disabled:opacity-50"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">Título/Frase Principal</label>
              <input 
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={isLoading}
                placeholder="Ex: 3 apps que vão salvar seu dia..."
                className="w-full bg-zinc-950 border border-zinc-700 text-white rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none placeholder-zinc-600 disabled:opacity-50"
              />
            </div>

            <button 
              type="submit" 
              disabled={isLoading || !topic.trim() || !title.trim()}
              className={`w-full font-bold py-4 rounded-xl transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)] flex items-center justify-center gap-2 group relative overflow-hidden ${
                isLoading 
                  ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed border border-zinc-700' 
                  : 'bg-blue-600 hover:bg-blue-500 text-white hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]'
              }`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span className="relative z-10">Gerando Plano...</span>
                  <div className="absolute bottom-0 left-0 h-1 bg-blue-400 transition-all duration-300" style={{ width: `${progress}%` }}></div>
                </>
              ) : (
                <>
                  <Layers className="w-5 h-5" />
                  Gerar Plano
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
        <div className="md:col-span-2 space-y-6">
          {!result && !isLoading && (
            <div className="h-full flex flex-col items-center justify-center text-zinc-600 border-2 border-dashed border-zinc-800/50 rounded-2xl bg-zinc-900/20 min-h-[400px]">
              <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mb-4">
                 <Scissors className="w-8 h-8 opacity-20" />
              </div>
              <p className="text-sm font-medium">Configure ao lado para receber o plano de edição.</p>
            </div>
          )}

          {result && (
            <div className="space-y-6 animate-fade-in">
              
              {/* Timeline Card */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
                <div className="bg-zinc-950/50 px-5 py-3 border-b border-zinc-800 flex items-center gap-2 text-blue-400">
                  <Film className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">Timeline (Passo a Passo)</span>
                </div>
                <div className="p-6 text-sm text-zinc-300 leading-relaxed whitespace-pre-wrap">
                  {result.content.editingTimeline}
                </div>
              </div>

              {/* Technical Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 
                 <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
                    <div className="flex items-center gap-2 text-yellow-400 mb-2">
                       <Scissors className="w-4 h-4" />
                       <h4 className="text-xs font-bold uppercase">Cortes Automáticos</h4>
                    </div>
                    <p className="text-xs text-zinc-400">{result.content.automaticCuts}</p>
                 </div>

                 <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
                    <div className="flex items-center gap-2 text-purple-400 mb-2">
                       <ZoomIn className="w-4 h-4" />
                       <h4 className="text-xs font-bold uppercase">Zoom Dinâmico</h4>
                    </div>
                    <p className="text-xs text-zinc-400">{result.content.dynamicZoom}</p>
                 </div>

                 <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
                    <div className="flex items-center gap-2 text-green-400 mb-2">
                       <Monitor className="w-4 h-4" />
                       <h4 className="text-xs font-bold uppercase">Título na Tela</h4>
                    </div>
                    <p className="text-xs text-zinc-400 font-bold">{result.content.onScreenTitle}</p>
                 </div>

                 <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
                    <div className="flex items-center gap-2 text-pink-400 mb-2">
                       <Music className="w-4 h-4" />
                       <h4 className="text-xs font-bold uppercase">Áudio Recomendado</h4>
                    </div>
                    <p className="text-xs text-zinc-400">{result.content.audioTrack}</p>
                 </div>

              </div>
              
              {/* B-Roll & Captions */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
                 <h4 className="text-sm font-bold text-white mb-4 border-b border-zinc-800 pb-2">Detalhes Finais</h4>
                 <div className="space-y-4">
                    <div>
                       <span className="text-xs font-bold text-zinc-500 uppercase block mb-1">B-Roll / Imagens de Fundo</span>
                       <p className="text-sm text-zinc-300">{result.content.backgroundFootage}</p>
                    </div>
                    <div>
                       <span className="text-xs font-bold text-zinc-500 uppercase block mb-1">Estilo da Legenda</span>
                       <p className="text-sm text-zinc-300">{result.content.captionsStyle}</p>
                    </div>
                    <div>
                       <span className="text-xs font-bold text-zinc-500 uppercase block mb-1">CTA Final</span>
                       <p className="text-sm text-brand-400 font-medium">"{result.content.finalCTA}"</p>
                    </div>
                 </div>
              </div>

            </div>
          )}
        </div>
      </div>
    </div>
  );
};