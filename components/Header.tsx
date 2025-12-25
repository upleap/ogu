import React, { useState } from 'react';
import { Menu, Send, X, ExternalLink } from 'lucide-react';

interface HeaderProps {
    currentView: 'home' | 'marketplace';
    onNavigate: (view: 'home' | 'marketplace') => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, onNavigate }) => {
  const [isSellModalOpen, setIsSellModalOpen] = useState(false);

  return (
    <>
        <header className="fixed top-0 w-full z-50 glass-nav h-16 flex items-center justify-between px-6 lg:px-12 transition-all duration-300">
        
        {/* Left: Logo Area */}
        <div className="flex items-center z-10">
            <button onClick={() => onNavigate('home')} className="flex items-center gap-2 group cursor-pointer focus:outline-none">
            <span className="font-bold text-2xl tracking-tighter text-white hover:text-white/90 transition-colors">
                syn<span className="text-brand">.ogu</span>
            </span>
            </button>
        </div>

        {/* Center: Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <button 
            onClick={() => onNavigate('home')} 
            className={`text-sm font-medium transition-colors focus:outline-none ${currentView === 'home' ? 'text-white' : 'text-dark-muted hover:text-brand'}`}
            >
            Home
            </button>
            <button 
            onClick={() => onNavigate('marketplace')} 
            className={`text-sm font-medium transition-colors focus:outline-none ${currentView === 'marketplace' ? 'text-white' : 'text-dark-muted hover:text-brand'}`}
            >
            Marketplace
            </button>
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center gap-4 z-10">
            <a 
                href="https://t.me/firelasted" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hidden sm:flex text-dark-muted hover:text-white transition-colors items-center justify-center w-10 h-10 rounded-full hover:bg-dark-surface" 
                title="Join us on Telegram"
            >
                <Send size={20} strokeWidth={1.5} className="-ml-0.5 mt-0.5" />
            </a>
            
            <button 
                onClick={() => setIsSellModalOpen(true)}
                className="text-sm font-medium bg-brand text-black px-4 py-2 rounded-md hover:bg-brand-hover shadow-[0_0_15px_rgba(62,207,142,0.3)] hover:shadow-[0_0_20px_rgba(62,207,142,0.5)] transition-all whitespace-nowrap"
            >
            Sell your Username
            </button>
            
            <button className="md:hidden text-dark-muted">
                <Menu size={24} />
            </button>
        </div>
        </header>

        {/* Sell Modal */}
        {isSellModalOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                {/* Blurred Background */}
                <div 
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                    onClick={() => setIsSellModalOpen(false)}
                ></div>
                
                {/* Content Box */}
                <div className="relative bg-dark-surface border border-dark-border rounded-xl p-6 w-full max-w-md shadow-2xl animate-fade-in-up z-10">
                    <button 
                        onClick={() => setIsSellModalOpen(false)}
                        className="absolute top-4 right-4 text-dark-muted hover:text-white transition-colors focus:outline-none"
                    >
                        <X size={20} />
                    </button>

                    <div className="flex flex-col items-center text-center pt-2">
                        <div className="w-14 h-14 bg-brand/10 rounded-full flex items-center justify-center mb-5 text-brand border border-brand/20">
                            <Send className="w-6 h-6 -ml-0.5 mt-0.5" />
                        </div>
                        
                        <h3 className="text-2xl font-bold text-white mb-3">List your Username</h3>
                        
                        <p className="text-dark-muted mb-8 leading-relaxed text-sm">
                            We curate only the best usernames. To list yours on our marketplace, please contact our team directly on Telegram for verification and pricing.
                        </p>

                        <a 
                            href="https://t.me/firelasted" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="w-full bg-brand text-black font-semibold py-3 px-4 rounded-lg hover:bg-brand-hover shadow-[0_0_15px_rgba(62,207,142,0.3)] hover:shadow-[0_0_20px_rgba(62,207,142,0.5)] transition-all flex items-center justify-center gap-2 group"
                        >
                            <span>Contact on Telegram</span>
                            <ExternalLink size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </a>
                    </div>
                </div>
            </div>
        )}
    </>
  );
};

export default Header;