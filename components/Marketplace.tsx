import React, { useState, useMemo, useEffect } from 'react';
import { ChevronDown, ArrowUpDown, X, ExternalLink, Search, Loader2 } from 'lucide-react';
import { Listing } from '../types';
import { storageService } from '../services/storage';

const DiscordIcon = ({ className }: { className?: string }) => (
    <svg role="img" viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
        <title>Discord</title>
        <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 00-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.419-2.1568 2.419zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.419-2.1568 2.419z"/>
    </svg>
);

const Marketplace: React.FC = () => {
    const [listings, setListings] = useState<Listing[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [sortOrder, setSortOrder] = useState<'default' | 'price-asc' | 'price-desc'>('default');
    const [typeFilter, setTypeFilter] = useState<string>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedListing, setSelectedListing] = useState<Listing | null>(null);

    // Fetch listings
    const fetchData = async () => {
        setIsLoading(true);
        const data = await storageService.getListings();
        setListings(data);
        setIsLoading(false);
    };

    // Initial Fetch and Subscription
    useEffect(() => {
        fetchData();
        
        // Subscribe to updates from Admin or other tabs
        const unsubscribe = storageService.subscribe(() => {
            fetchData();
        });

        return unsubscribe;
    }, []);

    const filteredAndSortedListings = useMemo(() => {
        let result = [...listings];

        // 1. Search Filter
        if (searchQuery) {
            const lowerQuery = searchQuery.toLowerCase().trim().replace(/[@/]/g, '');
            result = result.filter(item => item.username.toLowerCase().includes(lowerQuery));
        }

        // 2. Type Filter
        if (typeFilter !== 'all') {
            result = result.filter(item => item.type === typeFilter);
        }

        // 3. Sort
        if (sortOrder === 'price-asc') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortOrder === 'price-desc') {
            result.sort((a, b) => b.price - a.price);
        }
        
        return result;
    }, [listings, sortOrder, typeFilter, searchQuery]);

    const getDisplayUsername = (listing: Listing) => {
        return listing.type === 'vanity' ? `/${listing.username}` : `@${listing.username}`;
    };

    return (
        <div className="pt-24 pb-20 px-4 min-h-screen relative">
             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand/5 rounded-full blur-[100px] -z-10 pointer-events-none"></div>
             
             <div className="max-w-6xl mx-auto">
                {/* Header and Controls */}
                <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-10 mb-12">
                    <div className="max-w-3xl">
                        <h2 className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-tighter">Marketplace</h2>
                        <p className="text-dark-muted text-xl font-light">Premium Discord usernames and vanities, Contact in the Telegram channel to buy or offer</p>
                    </div>

                    <div className="flex flex-col md:flex-row items-center gap-3 w-full xl:w-auto">
                        {/* Search Bar */}
                        <div className="relative group w-full md:w-64">
                            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-muted group-hover:text-white transition-colors" />
                            <input 
                                type="text" 
                                placeholder="Search..." 
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="bg-dark-surface border border-dark-border text-white text-sm rounded-md pl-10 pr-4 py-2.5 focus:outline-none focus:border-brand/50 hover:border-dark-muted transition-colors w-full placeholder:text-dark-muted"
                            />
                        </div>

                        {/* Type Filter */}
                        <div className="relative group w-full md:w-48">
                            <select 
                                value={typeFilter}
                                onChange={(e) => setTypeFilter(e.target.value)}
                                className="appearance-none bg-dark-surface border border-dark-border text-white text-sm rounded-md pl-4 pr-10 py-2.5 focus:outline-none focus:border-brand/50 hover:border-dark-muted transition-colors cursor-pointer w-full"
                            >
                                <option value="all">All Types</option>
                                <option value="username">Usernames (@)</option>
                                <option value="vanity">Vanities (/)</option>
                            </select>
                            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-dark-muted group-hover:text-white transition-colors" />
                        </div>

                        {/* Price Sort */}
                        <div className="relative group w-full md:w-56">
                            <select 
                                value={sortOrder}
                                onChange={(e) => setSortOrder(e.target.value as any)}
                                className="appearance-none bg-dark-surface border border-dark-border text-white text-sm rounded-md pl-4 pr-10 py-2.5 focus:outline-none focus:border-brand/50 hover:border-dark-muted transition-colors cursor-pointer w-full"
                            >
                                <option value="default">Sort by: Featured</option>
                                <option value="price-asc">Price: Low to High</option>
                                <option value="price-desc">Price: High to Low</option>
                            </select>
                            <ArrowUpDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-dark-muted group-hover:text-white transition-colors" />
                        </div>
                    </div>
                </div>

                {/* List Container */}
                <div className="flex flex-col gap-3">
                    {isLoading ? (
                        <div className="flex justify-center items-center py-20">
                            <Loader2 className="w-8 h-8 text-brand animate-spin" />
                        </div>
                    ) : filteredAndSortedListings.length > 0 ? (
                        filteredAndSortedListings.map((item) => (
                            <div key={item.id} className="group bg-dark-surface border border-dark-border rounded-lg p-4 hover:border-brand/50 transition-all duration-200 hover:bg-[#232323] flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 animate-fade-in">
                                
                                {/* Left Side: Icon + Info */}
                                <div className="flex items-center gap-4 w-full sm:w-auto">
                                    <div className="p-2.5 bg-[#252525] rounded-md border border-dark-border group-hover:border-brand/30 transition-colors shrink-0 text-white">
                                        <DiscordIcon className="w-5 h-5" />
                                    </div>
                                    <div className="flex flex-col">
                                        <div className="flex items-center gap-2">
                                            <h3 className="text-lg font-mono font-medium text-white">{getDisplayUsername(item)}</h3>
                                            <div className="flex items-center gap-1.5">
                                                <span className="text-[10px] font-mono text-brand bg-brand/10 px-1.5 py-0.5 rounded border border-brand/20 uppercase tracking-wide">
                                                    Available
                                                </span>
                                                {item.type === 'username' && (
                                                    item.oge ? (
                                                        <span className="text-[10px] font-mono text-brand bg-brand/10 px-1.5 py-0.5 rounded border border-brand/20 uppercase tracking-wide">
                                                            OGE
                                                        </span>
                                                    ) : (
                                                        <span className="text-[10px] font-mono text-red-400 bg-red-400/10 px-1.5 py-0.5 rounded border border-red-400/20 uppercase tracking-wide">
                                                            NO OGE
                                                        </span>
                                                    )
                                                )}
                                                {item.type === 'vanity' && (
                                                    <span className="text-[10px] font-mono text-blue-400 bg-blue-400/10 px-1.5 py-0.5 rounded border border-blue-400/20 uppercase tracking-wide">
                                                        VANITY
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        <p className="text-dark-muted text-sm">{item.type === 'vanity' ? 'Discord Vanity' : 'Discord Username'}</p>
                                    </div>
                                </div>

                                {/* Right Side: Price + Action */}
                                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pl-14 sm:pl-0 pt-2 sm:pt-0 border-t border-dark-border sm:border-0 border-dashed sm:border-solid">
                                    <span className="text-lg font-bold text-white tracking-tight">${item.price.toLocaleString()}</span>
                                    <button 
                                        onClick={() => setSelectedListing(item)}
                                        className="text-sm font-semibold bg-white text-black px-5 py-2 rounded-md hover:bg-gray-200 transition-colors whitespace-nowrap shadow-sm"
                                    >
                                        Contact
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-20 border border-dashed border-dark-border rounded-lg bg-dark-surface/50">
                            <p className="text-dark-muted">No items found matching your filters.</p>
                            <button 
                                onClick={() => {setSortOrder('default'); setTypeFilter('all'); setSearchQuery('');}}
                                className="mt-4 text-sm text-brand hover:text-brand-hover underline"
                            >
                                Clear filters
                            </button>
                        </div>
                    )}
                </div>
             </div>

             {/* Modal */}
             {selectedListing && (
                <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                    {/* Blurred Background */}
                    <div 
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                        onClick={() => setSelectedListing(null)}
                    ></div>
                    
                    {/* Content Box */}
                    <div className="relative bg-dark-surface border border-dark-border rounded-xl p-6 w-full max-w-md shadow-2xl animate-fade-in-up z-10">
                        <button 
                            onClick={() => setSelectedListing(null)}
                            className="absolute top-4 right-4 text-dark-muted hover:text-white transition-colors focus:outline-none"
                        >
                            <X size={20} />
                        </button>

                        <div className="flex flex-col items-center text-center">
                            <div className="w-16 h-16 bg-brand/10 rounded-full flex items-center justify-center mb-5 text-brand border border-brand/20">
                                <DiscordIcon className="w-8 h-8" />
                            </div>
                            
                            <h3 className="text-3xl font-mono font-bold text-white mb-3">{getDisplayUsername(selectedListing)}</h3>
                            
                            <div className="flex gap-2 mb-6">
                                <span className="text-xs font-mono text-brand bg-brand/10 px-2 py-1 rounded border border-brand/20 uppercase tracking-wide">
                                    Available
                                </span>
                                {selectedListing.type === 'username' ? (
                                    selectedListing.oge ? (
                                        <span className="text-xs font-mono text-brand bg-brand/10 px-2 py-1 rounded border border-brand/20 uppercase tracking-wide">
                                            OGE
                                        </span>
                                    ) : (
                                        <span className="text-xs font-mono text-red-400 bg-red-400/10 px-2 py-1 rounded border border-red-400/20 uppercase tracking-wide">
                                            NO OGE
                                        </span>
                                    )
                                ) : (
                                    <span className="text-xs font-mono text-blue-400 bg-blue-400/10 px-2 py-1 rounded border border-blue-400/20 uppercase tracking-wide">
                                        VANITY
                                    </span>
                                )}
                            </div>

                            <div className="w-full h-px bg-dark-border mb-6"></div>

                            <p className="text-dark-muted mb-8 leading-relaxed text-sm">
                                {selectedListing.description || "This premium handle is available for immediate transfer. Secure ownership of this exclusive digital asset today."}
                            </p>

                            <a 
                                href="https://t.me/firelasted" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="w-full bg-brand text-black font-semibold py-3 px-4 rounded-lg hover:bg-brand-hover shadow-[0_0_15px_rgba(62,207,142,0.3)] hover:shadow-[0_0_20px_rgba(62,207,142,0.5)] transition-all flex items-center justify-center gap-2 group"
                            >
                                <span>Purchase for ${selectedListing.price.toLocaleString()}</span>
                                <ExternalLink size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </a>
                        </div>
                    </div>
                </div>
             )}
        </div>
    );
};

export default Marketplace;