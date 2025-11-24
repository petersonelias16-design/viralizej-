import React, { useState } from 'react';
import { Copy, Check, Share2, Video } from 'lucide-react';
import { ViralContent } from '../types';

interface ResultCardProps {
  content: ViralContent;
  index: number;
}

export const ResultCard: React.FC<ResultCardProps> = ({ content, index }) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden hover:border-zinc-700 transition-colors">
      <div className="bg-zinc-900 border-b border-zinc-800 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="bg-brand-900/50 text-brand-300 text-xs font-bold px-2 py-1 rounded border border-brand-800/50">
            OPÇÃO {index + 1}
          </span>
          <span className="text-zinc-500 text-xs font-medium uppercase tracking-wider">Modo Turbo</span>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Hook Section */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold text-brand-400 uppercase tracking-wide flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-pulse"></span>
              Hook (Gancho)
            </h4>
            <button
              onClick={() => copyToClipboard(content.hook, 'hook')}
              className="text-zinc-500 hover:text-white transition-colors"
              title="Copiar"
            >
              {copiedField === 'hook' ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
          <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-800 text-zinc-100 font-medium text-lg">
            "{content.hook}"
          </div>
        </div>

        {/* Title Section */}
        <div className="space-y-2">
           <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold text-zinc-400 uppercase tracking-wide">Título na Tela</h4>
            <button
              onClick={() => copyToClipboard(content.title, 'title')}
              className="text-zinc-500 hover:text-white transition-colors"
            >
              {copiedField === 'title' ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
          <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-800 text-zinc-300">
            {content.title}
          </div>
        </div>

        {/* Script/Guide Section */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold text-zinc-400 uppercase tracking-wide flex items-center gap-2">
              <Video className="w-3 h-3" />
              Roteiro Visual (8-15s)
            </h4>
          </div>
          <div className="bg-zinc-800/30 p-4 rounded-lg border border-zinc-800/50 text-zinc-400 text-sm italic leading-relaxed">
            {content.scriptGuide}
          </div>
        </div>

        {/* Caption Section */}
        <div className="space-y-2">
           <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold text-zinc-400 uppercase tracking-wide">Legenda</h4>
            <button
              onClick={() => copyToClipboard(content.caption, 'caption')}
              className="text-zinc-500 hover:text-white transition-colors"
            >
              {copiedField === 'caption' ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
          <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-800 text-zinc-400 text-sm h-24 overflow-y-auto custom-scrollbar">
            {content.caption}
          </div>
        </div>
      </div>
    </div>
  );
};
