import React, { useState, useRef, useEffect } from 'react';
import { Upload, Play, Copy, Check, Loader2, ArrowRight, Film, AlertCircle, ScanLine, Music2, Sparkles, Eye, Hash } from 'lucide-react';
import { generateVideoViralContent } from '../services/geminiService';
import { VideoViralResult } from '../types';
import { TONES } from '../constants';

export const VideoViralView: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [topic, setTopic] = useState('');
  const [tone, setTone] = useState(TONES[0]);
  const [keywords, setKeywords] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<VideoViralResult | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [topicError, setTopicError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let interval: any;
    if (isLoading) {
      setProgress(0);
      interval = setInterval(() => {
        setProgress((prev) => {
          const increment = Math.random() * (prev > 80 ? 2 : 8);
          return Math.min(prev + increment, 98);
        });
      }, 800);
    } else {
      setProgress(0);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setVideoUrl(URL.createObjectURL(selectedFile));
      setResult(null);
      setTopicError(null);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const selectedFile = e.dataTransfer.files[0];
      if (selectedFile.type.startsWith('video/')) {
        setFile(selectedFile);
        setVideoUrl(URL.createObjectURL(selectedFile));
        setResult(null);
        setTopicError(null);
      }
    }
  };

  const handleTopicChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTopic(e.target.value);
    if (topicError) setTopicError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    let isValid = true;
    
    if (!file) {
      alert("Por favor, faça o upload de um vídeo primeiro.");
      return;
    }

    if (!topic.trim()) {
      setTopicError('Por favor, diga o nicho ou assunto do vídeo.');
      isValid = false;
    } else if (topic.trim().length < 3) {
      setTopicError('O assunto deve ter pelo menos 3 caracteres.');
      isValid = false;
    }

    if (!isValid) return;

    setIsLoading(true);
    setTopicError(null);

    try {
      const data = await generateVideoViralContent(file, topic, tone, keywords);
      setResult({
        id: crypto.randomUUID(),
        timestamp: Date.now(),
        topic,
        itemCount: 10,
        ...data
      });
    } catch (error) {
      console.error(error);
      alert("Erro ao processar vídeo. Tente novamente.");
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
    <div className="max-w-6xl mx-auto pb-20">
      <div className="mb-8 text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-900/30 border border-brand-500/30 text-brand-300 text-xs font-bold mb-4 uppercase tracking-wider">
          <Sparkles className="w-3 h-3" />
          Método Preguiçoso
        </div>
        <h2 className="text-3xl font-display font-bold text-white mb-2 flex items-center justify-center gap-2">
          Viraliza Sem Aparecer
        </h2>
        <p className="text-zinc-400 max-w-lg mx-auto">
          Pegue um vídeo aleatório da galeria, escolha um áudio em alta e deixe a IA criar o título e o gancho perfeito.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Left Column: Input & Video Preview */}
        <div className="space-y-6 lg:sticky lg:top-24">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Steps Guide */}
            <div className="flex items-center justify-between px-2 text-xs font-medium text-zinc-500 uppercase tracking-wide">
              <span>1. Vídeo de Fundo</span>
              <span>2. Nicho/Assunto</span>
              <span>3. Mágica</span>
            </div>

            {/* Video Upload & Preview Area */}
            <div 
              className={`border-2 border-dashed rounded-3xl p-0 text-center transition-all relative overflow-hidden group shadow-2xl ${
                file ? 'border-brand-500/50 bg-black' : 'border-zinc-800 hover:border-zinc-700 bg-zinc-900'
              } ${!isLoading ? 'cursor-pointer' : 'cursor-default'}`}
              onDragOver={(e) => !isLoading && e.preventDefault()}
              onDrop={(e) => !isLoading && handleDrop(e)}
              onClick={() => !isLoading && fileInputRef.current?.click()}
              style={{ minHeight: '500px', aspectRatio: '9/16' }}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="video/*" 
                onChange={handleFileChange} 
                disabled={isLoading}
              />

              {/* Loading Overlay */}
              {isLoading && (
                <div className="absolute inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-6 transition-all duration-500">
                  <div className="relative w-24 h-24 mb-8">
                    <div className="absolute inset-0 border-4 border-zinc-800 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <ScanLine className="w-10 h-10 text-brand-400 animate-pulse" />
                    </div>
                  </div>
                  
                  <div className="w-full max-w-[240px] space-y-4">
                    <div className="flex justify-between text-xs font-bold text-brand-300 uppercase tracking-wider">
                      <span className="animate-pulse">Gerando Título Viral</span>
                      <span className="font-mono">{Math.round(progress)}%</span>
                    </div>
                    <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-brand-600 via-purple-500 to-brand-400 transition-all duration-300 ease-out relative"
                        style={{ width: `${progress}%` }}
                      >
                        <div className="absolute inset-0 bg-white/30 w-full h-full animate-[shimmer_1s_infinite]"></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Video Preview with Overlay */}
              <div className={`w-full h-full flex items-center justify-center ${isLoading ? 'opacity-20 blur-sm' : ''}`}>
                {videoUrl ? (
                  <div className="relative w-full h-full bg-black flex items-center justify-center">
                    <video 
                      src={videoUrl} 
                      className="w-full h-full object-contain" 
                      controls={!isLoading}
                      loop
                      muted
                      playsInline
                    />
                    
                    {/* TITLE OVERLAY - VISUALIZAÇÃO DA TELA */}
                    {result && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20 p-8 animate-fade-in">
                        <div className="transform -translate-y-12 w-full">
                          <h2 className="text-white font-display font-black text-4xl md:text-5xl text-center uppercase drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)] leading-none bg-black/40 p-6 rounded-2xl backdrop-blur-sm border border-white/10 shadow-2xl break-words">
                            {result.screenTitle}
                          </h2>
                          <div className="mt-4 flex justify-center">
                             <span className="bg-brand-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
                               Preview da Tela
                             </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {!isLoading && !result && (
                      <button 
                        type="button"
                        onClick={(e) => { e.stopPropagation(); setFile(null); setVideoUrl(null); setResult(null); }}
                        className="absolute top-4 right-4 bg-zinc-900/80 text-zinc-400 p-2 rounded-full hover:text-white hover:bg-red-500/20 hover:border-red-500/50 border border-transparent transition-all z-30"
                        title="Trocar vídeo"
                      >
                        <span className="sr-only">Remover</span>
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-12 px-6">
                    <div className="w-20 h-20 rounded-2xl bg-zinc-800/50 border border-zinc-700/50 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-brand-500/50 group-hover:bg-brand-500/10 transition-all duration-300 shadow-xl">
                      <Upload className="w-10 h-10 text-zinc-400 group-hover:text-brand-400 transition-colors" />
                    </div>
                    <h3 className="text-zinc-200 font-bold text-xl mb-3">Toque para adicionar Vídeo</h3>
                    <p className="text-zinc-500 text-sm max-w-[220px] leading-relaxed">
                      Carregue um vídeo simples da sua galeria (paisagem, rotina, aesthetic).
                    </p>
                    <div className="mt-8 flex items-center gap-2 text-xs text-brand-400 bg-brand-900/20 px-4 py-2 rounded-full border border-brand-500/20">
                      <Music2 className="w-3 h-3" />
                      <span>Recomendado: Áudio em Alta</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Input Subject - FIXED LAYOUT BUG */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-lg relative z-10 space-y-5">
              
              {/* Nicho / Tópico */}
              <div className="space-y-3">
                <label className="text-sm font-bold text-white flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-500"></span>
                  Qual o Nicho ou Ideia do vídeo?
                </label>
                <div className="relative">
                  <input 
                    type="text" 
                    value={topic}
                    onChange={handleTopicChange}
                    placeholder="Ex: Marketing Digital, Rotina de Estudos, Emagrecimento..."
                    disabled={isLoading}
                    className={`w-full bg-zinc-950 border text-white rounded-xl px-4 py-4 text-base focus:ring-2 focus:outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                      topicError 
                        ? 'border-red-500 focus:ring-red-500 focus:border-red-500' 
                        : 'border-zinc-800 focus:ring-brand-500 focus:border-transparent'
                    }`}
                  />
                  {topicError && (
                    <div className="absolute right-3 top-4 text-red-500 animate-pulse">
                      <AlertCircle className="w-5 h-5" />
                    </div>
                  )}
                </div>
                {topicError && (
                  <p className="text-red-400 text-xs mt-1 flex items-center gap-1 animate-fade-in">
                    {topicError}
                  </p>
                )}
              </div>

              {/* Grid for Tone and Keywords */}
              <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <label className="text-xs font-semibold text-zinc-400">Tom de Voz</label>
                    <div className="relative">
                       <select 
                          value={tone}
                          onChange={(e) => setTone(e.target.value)}
                          disabled={isLoading}
                          className="w-full bg-zinc-950 border border-zinc-800 text-white text-sm rounded-lg px-3 py-2.5 focus:ring-1 focus:ring-brand-500 outline-none appearance-none"
                       >
                          {TONES.map(t => <option key={t} value={t}>{t.split('(')[0]}</option>)}
                       </select>
                    </div>
                 </div>
                 
                 <div className="space-y-2">
                    <label className="text-xs font-semibold text-zinc-400">Palavras-chave</label>
                    <input 
                       type="text"
                       value={keywords}
                       onChange={(e) => setKeywords(e.target.value)}
                       disabled={isLoading}
                       placeholder="Opcional"
                       className="w-full bg-zinc-950 border border-zinc-800 text-white text-sm rounded-lg px-3 py-2.5 focus:ring-1 focus:ring-brand-500 outline-none placeholder-zinc-700"
                    />
                 </div>
              </div>

              <button 
                type="submit" 
                disabled={isLoading}
                className={`w-full mt-2 font-bold py-4 rounded-xl transition-all shadow-[0_0_20px_rgba(124,58,237,0.3)] flex items-center justify-center gap-2 group relative overflow-hidden ${
                  isLoading 
                    ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed border border-zinc-700' 
                    : 'bg-brand-600 hover:bg-brand-500 text-white hover:shadow-[0_0_30px_rgba(124,58,237,0.5)]'
                }`}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Gerando Viral...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5 fill-white" />
                    Criar Conteúdo
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Results Cards */}
        <div className="space-y-6">
          {!result && !isLoading && (
            <div className="h-full flex flex-col items-center justify-center text-zinc-600 border-2 border-dashed border-zinc-800/50 rounded-3xl bg-zinc-900/20 min-h-[500px]">
              <div className="w-20 h-20 bg-zinc-900 rounded-full flex items-center justify-center mb-6">
                 <Film className="w-10 h-10 opacity-20" />
              </div>
              <h4 className="text-lg font-medium text-zinc-400 mb-2">Área de Resultados</h4>
              <p className="text-sm text-zinc-600 max-w-xs text-center">
                O título, o gancho e a legenda aparecerão aqui após você enviar o vídeo.
              </p>
            </div>
          )}

          {isLoading && (
            <div className="h-full flex flex-col items-center justify-center space-y-8 min-h-[500px] border border-zinc-800/50 rounded-3xl bg-zinc-900/20">
               {/* Skeleton Loaders */}
               <div className="w-3/4 h-32 bg-zinc-900/50 rounded-2xl animate-pulse"></div>
               <div className="w-3/4 h-24 bg-zinc-900/50 rounded-2xl animate-pulse delay-100"></div>
               <div className="w-3/4 h-48 bg-zinc-900/50 rounded-2xl animate-pulse delay-200"></div>
            </div>
          )}

          {result && (
            <div className="space-y-6 animate-slide-up">
              
              {/* Card 1: Screen Title (Synced with Video Overlay) */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-lg group hover:border-zinc-700 transition-colors">
                <div className="bg-gradient-to-r from-purple-900/20 to-zinc-900 px-4 py-3 border-b border-zinc-800 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                     <Eye className="w-4 h-4 text-purple-400" />
                     <span className="text-xs font-bold text-purple-300 uppercase tracking-wider">Título na Tela (Fixo)</span>
                  </div>
                  <button 
                    onClick={() => copyToClipboard(result.screenTitle, 'title')} 
                    className="text-zinc-500 hover:text-white bg-zinc-800 hover:bg-zinc-700 p-1.5 rounded-md transition-all"
                    title="Copiar"
                  >
                    {copiedField === 'title' ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                <div className="p-6">
                   <div className="text-2xl md:text-3xl font-display font-black text-white leading-tight tracking-tight text-center bg-black/40 p-4 rounded-xl border border-white/10 shadow-inner">
                     {result.screenTitle}
                   </div>
                   <p className="text-center text-xs text-zinc-500 mt-3 flex items-center justify-center gap-1">
                     <Eye className="w-3 h-3" />
                     Veja o preview no vídeo ao lado
                   </p>
                </div>
              </div>

              {/* Card 2: Viral Hook */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-lg group hover:border-zinc-700 transition-colors">
                <div className="bg-gradient-to-r from-blue-900/20 to-zinc-900 px-4 py-3 border-b border-zinc-800 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                     <Sparkles className="w-4 h-4 text-blue-400" />
                     <span className="text-xs font-bold text-blue-300 uppercase tracking-wider">Gancho de Abertura</span>
                  </div>
                  <button 
                    onClick={() => copyToClipboard(result.viralHook, 'hook')} 
                    className="text-zinc-500 hover:text-white bg-zinc-800 hover:bg-zinc-700 p-1.5 rounded-md transition-all"
                    title="Copiar"
                  >
                    {copiedField === 'hook' ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                <div className="p-6">
                   <p className="text-white text-lg font-medium pl-4 border-l-4 border-blue-500 py-1">
                     "{result.viralHook}"
                   </p>
                </div>
              </div>

              {/* Card 3: Value Caption */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-lg group hover:border-zinc-700 transition-colors">
                <div className="bg-gradient-to-r from-green-900/20 to-zinc-900 px-4 py-3 border-b border-zinc-800 flex justify-between items-center">
                   <div className="flex items-center gap-2">
                     <ScanLine className="w-4 h-4 text-green-400" />
                     <span className="text-xs font-bold text-green-300 uppercase tracking-wider">Legenda de Valor</span>
                  </div>
                  <button 
                    onClick={() => copyToClipboard(result.captionList, 'list')} 
                    className="text-zinc-500 hover:text-white bg-zinc-800 hover:bg-zinc-700 p-1.5 rounded-md transition-all"
                    title="Copiar"
                  >
                    {copiedField === 'list' ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                <div className="p-6 bg-zinc-950 relative">
                   <pre className="text-zinc-300 whitespace-pre-wrap font-sans text-sm leading-relaxed max-h-[400px] overflow-y-auto custom-scrollbar pr-2">
                     {result.captionList}
                   </pre>
                </div>
              </div>

               {/* Card 4: Hashtags */}
               {result.hashtags && result.hashtags.length > 0 && (
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-lg group hover:border-zinc-700 transition-colors">
                  <div className="bg-gradient-to-r from-pink-900/20 to-zinc-900 px-4 py-3 border-b border-zinc-800 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <Hash className="w-4 h-4 text-pink-400" />
                      <span className="text-xs font-bold text-pink-300 uppercase tracking-wider">Hashtags Inteligentes</span>
                    </div>
                    <button 
                      onClick={() => copyToClipboard(result.hashtags.join(' '), 'hashtags')} 
                      className="text-zinc-500 hover:text-white bg-zinc-800 hover:bg-zinc-700 p-1.5 rounded-md transition-all"
                      title="Copiar"
                    >
                      {copiedField === 'hashtags' ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                  <div className="p-6 bg-zinc-950 flex flex-wrap gap-2">
                    {result.hashtags.map((tag, idx) => (
                      <span key={idx} className="bg-zinc-900 text-zinc-400 text-xs px-2.5 py-1 rounded-full border border-zinc-800">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}
        </div>
      </div>
    </div>
  );
};