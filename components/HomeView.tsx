import React from 'react';
import { Zap, TrendingUp, Lock, PlayCircle } from 'lucide-react';

interface HomeViewProps {
  onStart: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 md:py-24 text-center px-4">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-brand-400 text-xs font-medium mb-8 animate-pulse">
        <span className="w-2 h-2 rounded-full bg-brand-500"></span>
        Novo Motor de IA 2.5 Flash
      </div>

      <h1 className="text-5xl md:text-7xl font-display font-bold text-white tracking-tight mb-6 max-w-4xl leading-tight">
        Viralize no Instagram <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-purple-600">
          Sem Aparecer.
        </span>
      </h1>

      <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
        Crie roteiros, hooks e legendas virais em segundos. 
        A ferramenta secreta para crescer rápido sem precisar de dancinhas.
      </p>

      <button 
        onClick={onStart}
        className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-brand-600 rounded-full hover:bg-brand-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-600 focus:ring-offset-zinc-900"
      >
        <div className="absolute inset-0 rounded-full bg-brand-600 blur-lg opacity-40 group-hover:opacity-60 transition-opacity"></div>
        <span className="relative flex items-center gap-2">
          Criar Conteúdo Agora
          <Zap className="w-5 h-5 fill-white" />
        </span>
      </button>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24 max-w-5xl w-full">
        <FeatureCard 
          icon={<TrendingUp className="w-6 h-6 text-brand-400" />}
          title="Fórmula Viral"
          desc="Algoritmos treinados nos Reels mais visualizados do Brasil."
        />
        <FeatureCard 
          icon={<Lock className="w-6 h-6 text-brand-400" />}
          title="Sem Aparecer"
          desc="Roteiros focados em conteúdo visual e texto, zero vergonha."
        />
        <FeatureCard 
          icon={<PlayCircle className="w-6 h-6 text-brand-400" />}
          title="Modo Turbo"
          desc="3 variações prontas para postar em menos de 5 segundos."
        />
      </div>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl text-left hover:border-zinc-700 transition-colors">
    <div className="w-12 h-12 bg-zinc-950 rounded-lg flex items-center justify-center mb-4 border border-zinc-800">
      {icon}
    </div>
    <h3 className="text-lg font-bold text-white mb-2 font-display">{title}</h3>
    <p className="text-zinc-500 text-sm leading-relaxed">{desc}</p>
  </div>
);
