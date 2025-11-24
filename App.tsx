import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { CreateView } from './components/CreateView';
import { HistoryView } from './components/HistoryView';
import { VideoViralView } from './components/VideoViralView';
import { ShortScriptView } from './components/ShortScriptView';
import { AiEditorView } from './components/AiEditorView';
import { ViewState, GeneratedResult } from './types';

function App() {
  const [view, setView] = useState<ViewState>(ViewState.HOME);
  const [history, setHistory] = useState<GeneratedResult[]>([]);

  // Load history from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('viraliza_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history");
      }
    }
  }, []);

  // Save history to local storage whenever it changes
  useEffect(() => {
    localStorage.setItem('viraliza_history', JSON.stringify(history));
  }, [history]);

  const handleSaveResult = (result: GeneratedResult) => {
    setHistory(prev => [result, ...prev]);
  };

  const handleClearHistory = () => {
    if (window.confirm("Tem certeza que deseja apagar todo o histórico?")) {
      setHistory([]);
    }
  };

  const renderView = () => {
    switch (view) {
      case ViewState.HOME:
        return <HomeView onStart={() => setView(ViewState.CREATE)} />;
      case ViewState.CREATE:
        return <CreateView onSave={handleSaveResult} />;
      case ViewState.VIDEO_VIRAL:
        return <VideoViralView />;
      case ViewState.SHORT_SCRIPT:
        return <ShortScriptView />;
      case ViewState.AI_EDITOR:
        return <AiEditorView />;
      case ViewState.HISTORY:
        return <HistoryView history={history} onClear={handleClearHistory} />;
      case ViewState.PROFILE:
        return (
          <div className="flex items-center justify-center h-[60vh] text-zinc-500">
            Em breve: Personalização avançada de perfil.
          </div>
        );
      default:
        return <HomeView onStart={() => setView(ViewState.CREATE)} />;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-brand-500/30 selection:text-brand-200">
      {view !== ViewState.HOME && (
        <Navbar currentView={view} setView={setView} />
      )}

      <main className="container mx-auto px-4 pt-6">
        {renderView()}
      </main>

      <footer className="py-8 text-center text-zinc-600 text-sm mt-auto border-t border-zinc-900">
        <p>© {new Date().getFullYear()} Viraliza Já. Feito para criadores ambiciosos.</p>
      </footer>
    </div>
  );
}

export default App;