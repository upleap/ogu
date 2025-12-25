
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Marketplace from './components/Marketplace';
import Admin from './components/Admin';
import { Lock } from 'lucide-react';

function App() {
  const [view, setView] = useState<'home' | 'marketplace' | 'admin'>('home');

  return (
    <div className="min-h-screen bg-dark-bg text-dark-text selection:bg-brand selection:text-black font-sans antialiased flex flex-col">
      {view !== 'admin' && <Header currentView={view as 'home' | 'marketplace'} onNavigate={(v) => setView(v)} />}
      
      <main className="flex-grow">
        {view === 'home' && <Hero onNavigate={() => setView('marketplace')} />}
        {view === 'marketplace' && <Marketplace />}
        {view === 'admin' && <Admin onNavigate={setView} />}
      </main>
      
      {/* Simple Footer just to anchor the page visually */}
      {view !== 'admin' && (
        <footer className="w-full border-t border-dark-border py-12 text-center text-dark-muted text-sm relative z-10 bg-dark-bg/50 backdrop-blur-sm">
            <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-2">
                    <span>© {new Date().getFullYear()}</span>
                    <span className="font-bold tracking-tighter text-white">
                        syn<span className="text-brand">.ogu</span>
                    </span>
                </div>
                <div className="flex gap-6 items-center">
                    <span className="cursor-default">Privacy</span>
                    <span className="cursor-default">Terms</span>
                    <button 
                        onClick={() => setView('admin')} 
                        className="opacity-10 hover:opacity-100 hover:text-brand transition-all"
                        title="Admin Login"
                    >
                        <Lock size={12} />
                    </button>
                </div>
            </div>
        </footer>
      )}
    </div>
  );
}

export default App;
