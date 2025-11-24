import React from 'react';
import { Zap, History, Video, ScrollText, Scissors } from 'lucide-react';
import { ViewState } from '../types';

interface NavbarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, setView }) => {
  const navItems = [
    { id: ViewState.CREATE, label: 'Criar (Texto)', icon: Zap },
    { id: ViewState.VIDEO_VIRAL, label: 'Viraliza Sem Aparecer', icon: Video },
    { id: ViewState.SHORT_SCRIPT, label: 'Roteiros (8-18s)', icon: ScrollText },
    { id: ViewState.AI_EDITOR, label: 'Editor (Planejador)', icon: Scissors },
    { id: ViewState.HISTORY, label: 'Histórico', icon: History },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer group" 
          onClick={() => setView(ViewState.HOME)}
        >
          <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(124,58,237,0.5)] group-hover:shadow-[0_0_25px_rgba(124,58,237,0.7)] transition-all">
            <Zap className="w-5 h-5 text-white fill-white" />
          </div>
          <span className="font-display font-bold text-xl text-white tracking-tight">
            Viraliza <span className="text-brand-500">Já</span>
          </span>
        </div>

        <div className="flex gap-1 overflow-x-auto no-scrollbar ml-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                currentView === item.id
                  ? 'bg-zinc-800 text-white border border-zinc-700'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
              }`}
            >
              <item.icon className={`w-4 h-4 ${currentView === item.id ? 'text-brand-400' : ''}`} />
              <span className="">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};