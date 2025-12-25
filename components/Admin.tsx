import React, { useState, useEffect } from 'react';
import { Listing } from '../types';
import { storageService } from '../services/storage';
import { authService } from '../services/auth';
import { Trash2, Plus, ArrowLeft, Lock, Loader2, LogOut, AlertCircle, RefreshCw } from 'lucide-react';

interface AdminProps {
  onNavigate: (view: 'home' | 'marketplace' | 'admin') => void;
}

const Admin: React.FC<AdminProps> = ({ onNavigate }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true); // Initial check loading
  const [isLoggingIn, setIsLoggingIn] = useState(false); // Form submit loading
  const [isActionLoading, setIsActionLoading] = useState(false); // CRUD action loading
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [operationError, setOperationError] = useState<string | null>(null); // New state for action errors
  const [listings, setListings] = useState<Listing[]>([]);
  
  // Form State
  const [newUsername, setNewUsername] = useState('');
  const [newType, setNewType] = useState<'username' | 'vanity'>('username');
  const [newPrice, setNewPrice] = useState('');
  const [newOge, setNewOge] = useState(false);
  const [newDescription, setNewDescription] = useState('');

  // Fetch listings helper
  const refreshListings = async () => {
    const data = await storageService.getListings();
    setListings(data);
  };

  useEffect(() => {
    // Check for existing session
    const checkAuth = async () => {
        const isAuth = authService.isAuthenticated();
        setIsAuthenticated(isAuth);
        if (isAuth) {
            await refreshListings();
        }
        setIsLoading(false);
    };
    checkAuth();

    // Subscribe to external updates
    const unsubscribe = storageService.subscribe(() => {
        if (authService.isAuthenticated()) {
            refreshListings();
        }
    });
    return unsubscribe;
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoggingIn(true);

    try {
        const cleanPassword = password.trim();
        const result = await authService.login(cleanPassword);
        
        if (result.success) {
            setIsAuthenticated(true);
            await refreshListings();
        } else {
            setError(result.error || 'Invalid credentials');
        }
    } catch (err) {
        setError('An error occurred during login');
    } finally {
        setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
      authService.logout();
  };

  const handleDelete = async (id: string) => {
    if (isActionLoading) return;
    setIsActionLoading(true);
    setOperationError(null);
    try {
        await storageService.deleteListing(id);
        await refreshListings();
    } catch (e: any) {
        console.error("Failed to delete", e);
        handleError(e);
    } finally {
        setIsActionLoading(false);
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setOperationError(null);
    if (!newUsername || !newPrice || isActionLoading) return;

    setIsActionLoading(true);
    try {
        await storageService.addListing({
            username: newUsername,
            type: newType,
            platform: 'Discord',
            price: parseFloat(newPrice),
            oge: newOge,
            description: newDescription || undefined
        });

        // Reset Form
        setNewUsername('');
        setNewPrice('');
        setNewDescription('');
        setNewOge(false);
        
        await refreshListings();
    } catch (e: any) {
        console.error("Failed to add", e);
        handleError(e);
    } finally {
        setIsActionLoading(false);
    }
  };

  const handleReset = async () => {
      setOperationError(null);
      if(window.confirm('Reset database to default? This cannot be undone.')) {
          setIsActionLoading(true);
          try {
            await storageService.reset();
            await refreshListings();
          } catch (e: any) {
              handleError(e);
          } finally {
            setIsActionLoading(false);
          }
      }
  };

  const handleError = (e: any) => {
      let msg = e.message || "Unknown error occurred";
      if (msg.includes("row-level security")) {
          msg = "Permission Denied: You need to add an RLS Policy in Supabase SQL Editor to allow writes.";
      }
      setOperationError(msg);
  };

  if (isLoading) {
      return (
          <div className="min-h-screen flex items-center justify-center bg-dark-bg">
              <Loader2 className="animate-spin text-brand" size={32} />
          </div>
      );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20 px-4 relative overflow-hidden">
        {/* Background Gradients for Login */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand/5 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

        <div className="w-full max-w-md bg-dark-surface border border-dark-border rounded-xl p-8 shadow-2xl animate-fade-in-up">
          <div className="flex flex-col items-center justify-center mb-8">
            <div className="w-16 h-16 bg-dark-bg border border-dark-border rounded-full flex items-center justify-center text-brand mb-4 shadow-inner">
              <Lock size={28} />
            </div>
            <h2 className="text-2xl font-bold text-white">Restricted Access</h2>
            <p className="text-dark-muted text-sm mt-2">Enter your master key to continue</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
                <input
                type="password"
                placeholder="Master Key"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full bg-dark-bg border ${error ? 'border-red-500 focus:border-red-500' : 'border-dark-border focus:border-brand'} rounded-lg px-4 py-3 text-white focus:outline-none transition-colors`}
                autoFocus
                />
                {error && (
                    <div className="flex items-center gap-2 text-red-400 text-xs animate-fade-in">
                        <AlertCircle size={12} />
                        <span>{error}</span>
                    </div>
                )}
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full bg-brand text-black font-semibold py-3 rounded-lg hover:bg-brand-hover transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(62,207,142,0.1)]"
            >
              {isLoggingIn ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    <span>Verifying...</span>
                  </>
              ) : (
                  'Authenticate'
              )}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="w-full text-dark-muted text-sm hover:text-white transition-colors py-2"
            >
              Return to Homepage
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 px-4 pb-20 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => onNavigate('home')}
            className="p-2 hover:bg-dark-surface rounded-full text-dark-muted hover:text-white transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-white">Database Manager</h1>
            <p className="text-dark-muted text-sm mt-1">Manage marketplace listings</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
            <button 
                onClick={handleReset}
                className="text-sm text-red-400 hover:text-red-300 underline disabled:opacity-50"
                disabled={isActionLoading}
            >
                Reset Data
            </button>
            <div className="h-6 w-px bg-dark-border"></div>
            <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-sm text-dark-muted hover:text-white transition-colors bg-dark-surface border border-dark-border px-3 py-2 rounded-md hover:border-dark-muted"
            >
                <LogOut size={16} />
                <span>Logout</span>
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Add New Form */}
        <div className="lg:col-span-1">
            <div className="bg-dark-surface border border-dark-border rounded-xl p-6 sticky top-24 shadow-lg relative">
                {isActionLoading && (
                    <div className="absolute inset-0 bg-dark-surface/80 backdrop-blur-[1px] z-10 flex items-center justify-center rounded-xl">
                        <Loader2 className="animate-spin text-brand" />
                    </div>
                )}
                <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <Plus size={20} className="text-brand" /> Add Listing
                </h2>
                
                {operationError && (
                    <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-start gap-2 text-xs text-red-200">
                        <AlertCircle size={14} className="mt-0.5 shrink-0" />
                        <span>{operationError}</span>
                    </div>
                )}

                <form onSubmit={handleAdd} className="space-y-4">
                    <div>
                        <label className="block text-xs font-medium text-dark-muted mb-1 uppercase tracking-wider">Username / Vanity</label>
                        <input
                            type="text"
                            value={newUsername}
                            onChange={(e) => setNewUsername(e.target.value)}
                            className="w-full bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-white focus:outline-none focus:border-brand transition-colors"
                            placeholder="e.g. wumpus"
                            required
                        />
                    </div>
                    
                    <div>
                        <label className="block text-xs font-medium text-dark-muted mb-1 uppercase tracking-wider">Type</label>
                        <select
                            value={newType}
                            onChange={(e) => setNewType(e.target.value as any)}
                            className="w-full bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-white focus:outline-none focus:border-brand transition-colors cursor-pointer"
                        >
                            <option value="username">Username (@)</option>
                            <option value="vanity">Vanity (/)</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-dark-muted mb-1 uppercase tracking-wider">Price ($)</label>
                        <input
                            type="number"
                            value={newPrice}
                            onChange={(e) => setNewPrice(e.target.value)}
                            className="w-full bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-white focus:outline-none focus:border-brand transition-colors"
                            placeholder="5000"
                            required
                        />
                    </div>

                    <div className="flex items-center gap-2 py-2">
                        <input
                            type="checkbox"
                            id="oge"
                            checked={newOge}
                            onChange={(e) => setNewOge(e.target.checked)}
                            className="w-4 h-4 rounded border-dark-border bg-dark-bg text-brand focus:ring-brand cursor-pointer"
                        />
                        <label htmlFor="oge" className="text-sm text-white select-none cursor-pointer">Original Email (OGE)</label>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-dark-muted mb-1 uppercase tracking-wider">Description</label>
                        <textarea
                            value={newDescription}
                            onChange={(e) => setNewDescription(e.target.value)}
                            className="w-full bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-white focus:outline-none focus:border-brand h-24 resize-none transition-colors"
                            placeholder="Optional description..."
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-brand text-black font-semibold py-3 rounded-lg hover:bg-brand-hover transition-colors shadow-lg shadow-brand/10"
                    >
                        Publish Listing
                    </button>
                </form>
            </div>
        </div>

        {/* Listings List */}
        <div className="lg:col-span-2 space-y-4">
            {listings.length === 0 ? (
                <div className="text-center text-dark-muted py-12 bg-dark-surface rounded-xl border border-dashed border-dark-border">
                    <div className="flex justify-center mb-4 text-dark-muted/50">
                        <ArrowLeft size={48} className="rotate-90 lg:rotate-0" />
                    </div>
                    <p>Database is empty.</p>
                    <p className="text-sm mt-2">Use the form to add your first listing.</p>
                </div>
            ) : (
                listings.map((item) => (
                    <div key={item.id} className="group bg-dark-surface border border-dark-border rounded-lg p-4 flex items-center justify-between hover:border-brand/30 transition-all duration-200">
                        <div className="flex items-center gap-4">
                            <div className="flex flex-col">
                                <span className="font-mono text-lg text-white font-medium flex items-center gap-2">
                                    {item.type === 'vanity' ? '/' : '@'}{item.username}
                                    {item.type === 'vanity' && <span className="text-[10px] bg-blue-500/10 text-blue-400 border border-blue-500/20 px-1.5 rounded uppercase">Vanity</span>}
                                </span>
                                <div className="flex gap-2 text-xs text-dark-muted mt-1">
                                    <span className="text-white font-medium">${item.price.toLocaleString()}</span>
                                    <span>•</span>
                                    <span className={item.oge ? 'text-brand' : 'text-red-400'}>{item.oge ? 'OGE' : 'NO OGE'}</span>
                                    <span className="hidden sm:inline">•</span>
                                    <span className="hidden sm:inline truncate max-w-[200px]">{item.description || 'No description'}</span>
                                </div>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                handleDelete(item.id);
                            }}
                            className="p-3 text-dark-muted hover:text-white hover:bg-red-500 rounded-lg transition-all relative z-20 cursor-pointer group-hover:shadow-lg disabled:opacity-50"
                            title="Delete Listing"
                            disabled={isActionLoading}
                        >
                            {isActionLoading ? <Loader2 size={20} className="animate-spin" /> : <Trash2 size={20} />}
                        </button>
                    </div>
                ))
            )}
        </div>
      </div>
    </div>
  );
};

export default Admin;