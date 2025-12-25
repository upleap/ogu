import React, { useState } from 'react';
import { ArrowRight, X, Info } from 'lucide-react';

interface HeroProps {
  onNavigate: () => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [isLearnMoreOpen, setIsLearnMoreOpen] = useState(false);

  return (
    <div className="relative min-h-screen flex flex-col justify-center items-center px-4 overflow-hidden -mt-16">
      
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-brand/10 rounded-full blur-[120px] -z-10 pointer-events-none opacity-50 mix-blend-screen"></div>
      <div className="absolute bottom-0 left-0 w-full h-[500px] bg-gradient-to-t from-dark-bg to-transparent pointer-events-none -z-10"></div>
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern bg-[length:40px_40px] opacity-[0.07] pointer-events-none -z-20"></div>

      <div className="w-full max-w-4xl mx-auto text-center z-10">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dark-surface border border-dark-border mb-8 animate-fade-in-up">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand"></span>
            </span>
            <span className="text-xs font-medium text-dark-muted uppercase tracking-wider">Premium Handles</span>
        </div>

        {/* Hero Text */}
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 drop-shadow-lg">
          Find your next <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-emerald-600">Username</span> today
        </h1>
        
        <p className="text-lg md:text-xl text-dark-muted mb-10 max-w-2xl mx-auto font-light">
          Premium, High-quality and cheap usernames. Secure the perfect handle for yourself today.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
                onClick={onNavigate}
                className="bg-brand text-black font-semibold h-12 px-8 rounded-md transition-all flex items-center gap-2 hover:bg-brand-hover shadow-[0_0_15px_rgba(62,207,142,0.3)] hover:shadow-[0_0_20px_rgba(62,207,142,0.5)]"
            >
                Go to Marketplace
            </button>
            <button 
                onClick={() => setIsLearnMoreOpen(true)}
                className="text-white bg-dark-surface border border-dark-border font-medium h-12 px-8 rounded-md transition-all hover:border-brand/50 hover:text-brand flex items-center gap-2"
            >
                Learn more <ArrowRight size={16} />
            </button>
        </div>
      </div>

      {/* Learn More Modal */}
      {isLearnMoreOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            {/* Blurred Background */}
            <div 
                className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                onClick={() => setIsLearnMoreOpen(false)}
            ></div>
            
            {/* Content Box */}
            <div className="relative bg-dark-surface border border-dark-border rounded-xl p-6 w-full max-w-lg shadow-2xl animate-fade-in-up z-10 max-h-[90vh] overflow-y-auto">
                <button 
                    onClick={() => setIsLearnMoreOpen(false)}
                    className="absolute top-4 right-4 text-dark-muted hover:text-white transition-colors focus:outline-none"
                >
                    <X size={20} />
                </button>

                <div className="flex flex-col items-center pt-2">
                    <div className="w-12 h-12 bg-brand/10 rounded-full flex items-center justify-center mb-5 text-brand border border-brand/20">
                        <Info className="w-6 h-6" />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white mb-6">About syn.ogu</h3>
                    
                    <div className="text-dark-muted text-sm leading-relaxed space-y-4 text-left">
                        <p>
                            Recently noticed that some people are having struggle with finding buyers and building a stable channel dedicated to their own niche.
                        </p>
                        <p>
                            It gets harder too when people ask for money so you can promote your own channel especially when you need to promo really bad!
                        </p>
                        <p>
                            This site will be only dedicated to selling usernames/vanities/badges that we don’t own, we will just help sellers get their buyer, and in exchange we will only take a fee of 7%.
                        </p>
                        
                        <h4 className="text-white font-semibold mt-4 text-base">“What we can help with?”</h4>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>Buying promos for this channel which your listings will be added on.</li>
                            <li>Gaining more sight on your list.</li>
                            <li>Have our own website to post your usernames on. (Website won’t have an automatic buy option)</li>
                            <li>We’ll create a twitter account promoting this channel which will also increase the reach from people outside of “OGU” community.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default Hero;