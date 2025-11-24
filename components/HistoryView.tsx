import React from 'react';
import { GeneratedResult } from '../types';
import { Clock, Trash2, ChevronRight } from 'lucide-react';
import { ResultCard } from './ResultCard';

interface HistoryViewProps {
  history: GeneratedResult[];
  onClear: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({ history, onClear }) => {
  const [selectedItem, setSelectedItem] = React.useState<GeneratedResult | null>(null);

  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4">
        <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center">
          <Clock className="w-8 h-8 text-zinc-600" />
        </div>
        <h3 className="text-xl font-display font-bold text-white">Histórico Vazio</h3>
        <p className="text-zinc-500 max-w-md">
          Você ainda não gerou nenhum conteúdo. Vá para a aba "Criar" para começar a viralizar.
        </p>
      </div>
    );
  }

  if (selectedItem) {
    return (
      <div className="max-w-3xl mx-auto pb-20">
        <button 
          onClick={() => setSelectedItem(null)}
          className="mb-6 flex items-center text-zinc-400 hover:text-white text-sm font-medium transition-colors"
        >
          ← Voltar para lista
        </button>
        <div className="mb-8">
          <h2 className="text-2xl font-display font-bold text-white">{selectedItem.topic}</h2>
          <div className="flex gap-3 mt-2 text-sm text-zinc-500">
            <span className="bg-zinc-900 px-2 py-1 rounded border border-zinc-800">{selectedItem.niche}</span>
            <span className="bg-zinc-900 px-2 py-1 rounded border border-zinc-800">{selectedItem.tone}</span>
            <span>{new Date(selectedItem.timestamp).toLocaleDateString('pt-BR')}</span>
          </div>
        </div>
        <div className="space-y-8">
          {selectedItem.contents.map((content, idx) => (
            <ResultCard key={idx} content={content} index={idx} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-display font-bold text-white">Histórico</h2>
        <button 
          onClick={onClear}
          className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 px-3 py-2 rounded bg-red-950/30 hover:bg-red-950/50 transition-colors"
        >
          <Trash2 className="w-3 h-3" />
          Limpar Tudo
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {history.map((item) => (
          <div 
            key={item.id}
            onClick={() => setSelectedItem(item)}
            className="group bg-zinc-900 border border-zinc-800 hover:border-brand-500/50 p-5 rounded-xl transition-all cursor-pointer flex items-center justify-between"
          >
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-medium text-white truncate group-hover:text-brand-400 transition-colors">
                {item.topic}
              </h3>
              <div className="flex items-center gap-3 mt-1 text-xs text-zinc-500">
                <span>{new Date(item.timestamp).toLocaleDateString('pt-BR')}</span>
                <span className="w-1 h-1 rounded-full bg-zinc-700"></span>
                <span>{item.niche}</span>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-zinc-600 group-hover:text-brand-400 transition-colors" />
          </div>
        ))}
      </div>
    </div>
  );
};
