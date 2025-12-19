
import React, { useState, useCallback } from 'react';
import { SearchState, Movie } from './types';
import { searchMovies } from './services/geminiService';
import MovieCard from './components/MovieCard';
import LoadingState from './components/LoadingState';

const App: React.FC = () => {
  const [state, setState] = useState<SearchState>({
    loading: false,
    query: '',
    results: [],
    sources: [],
    error: null
  });

  const [hasSearched, setHasSearched] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [activeMovie, setActiveMovie] = useState<Movie | null>(null);

  const executeSearch = useCallback(async (query: string) => {
    if (!query.trim()) return;
    
    setHasSearched(true);
    setState(prev => ({ ...prev, loading: true, error: null, query }));
    setInputValue(query);

    try {
      const data = await searchMovies(query);
      setState(prev => ({
        ...prev,
        loading: false,
        results: data.movies,
        sources: data.sources
      }));
    } catch (err: any) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: err.message || "UNAUTHORIZED ACCESS OR SEARCH ERROR."
      }));
    }
  }, []);

  return (
    <div className="min-h-screen">
      {!hasSearched ? (
        <div className="flex flex-col items-center justify-center min-h-screen px-4 pb-20">
          <div className="flex flex-col items-center mb-8">
            <div className="logo-lines">
              <div className="logo-line"></div>
              <div className="logo-line"></div>
              <div className="logo-line"></div>
            </div>
            
            <div className="relative w-48 h-48 flex items-center justify-center">
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="#eab308" strokeWidth="2" strokeDasharray="2 1" />
                <path d="M50 5 L55 45 L95 50 L55 55 L50 95 L45 55 L5 50 L45 45 Z" fill="#003580" />
                <circle cx="50" cy="50" r="30" fill="#003580" stroke="#ffffff" strokeWidth="0.5" strokeDasharray="2 2" />
                {[...Array(8)].map((_, i) => (
                  <circle key={i} cx={50 + 25 * Math.cos(i * Math.PI / 4)} cy={50 + 25 * Math.sin(i * Math.PI / 4)} r="1.5" fill="#ffffff" />
                ))}
              </svg>
              <div className="relative z-10 text-cyan-400 text-7xl">
                <i className="fas fa-dove scale-x-[-1.5] rotate-[-45deg] absolute -translate-x-4 -translate-y-2 opacity-80"></i>
                <i className="fas fa-dove scale-x-[1.5] rotate-[45deg] relative translate-x-4 -translate-y-2 opacity-80"></i>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-cyan-900 border border-cyan-400 rounded-sm rotate-45"></div>
              </div>
            </div>
          </div>

          <div className="text-center mb-10">
            <h1 className="falcontron-title text-5xl font-black mb-1 uppercase">FALCONTRON</h1>
            <p className="text-[#3c558c] text-[10px] tracking-[0.4em] font-bold">A NEW WORLD ORDER INITIATIVE</p>
          </div>

          <div className="w-full max-w-xl flex flex-col gap-4">
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                executeSearch(inputValue);
              }}
              className="flex items-center gap-4"
            >
              <span className="text-white text-[11px] font-bold tracking-widest whitespace-nowrap uppercase">ASSET SEARCH :</span>
              <div className="relative flex-1 group">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Locate movies, docs or series..."
                  className="w-full h-8 px-4 pr-10 secure-input text-xs focus:outline-none focus:ring-1 focus:ring-cyan-400"
                />
                <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2">
                   <i className="fas fa-search text-gray-400 text-sm group-hover:text-cyan-400 transition-colors"></i>
                </button>
              </div>
            </form>
            <div className="text-center">
              <p className="text-[#3c558c] text-[9px] uppercase tracking-widest">Targeting: Long-form assets (30m+) // BitTorrent Mesh Enabled</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-black/40 min-h-screen">
          <nav className="p-4 border-b border-[#1a2a4a] flex items-center justify-between bg-black/80 sticky top-0 z-50">
            <div 
              className="cursor-pointer flex items-center gap-2"
              onClick={() => { setHasSearched(false); setInputValue(''); }}
            >
              <div className="w-8 h-8 flex items-center justify-center border border-cyan-900 rounded bg-[#001242]">
                 <i className="fas fa-dove text-cyan-400 text-xs"></i>
              </div>
              <h2 className="falcontron-title text-xl font-black uppercase">FALCONTRON</h2>
            </div>
            
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                executeSearch(inputValue);
              }}
              className="flex-1 max-w-xl mx-8"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="w-full h-8 px-4 secure-input text-xs focus:outline-none"
              />
            </form>

            <div className="flex items-center gap-4 text-[10px] font-bold text-[#3c558c] uppercase tracking-widest">
              <span>Nodes: <span className="text-cyan-400">8.2K PEERS</span></span>
              <div className="w-8 h-8 rounded-full border border-[#1a2a4a] bg-zinc-900 overflow-hidden">
                <img src="https://ui-avatars.com/api/?name=Admin&background=001242&color=00d2ff" alt="Agent" />
              </div>
            </div>
          </nav>

          <main className="max-w-7xl mx-auto p-8">
            {state.loading ? (
              <LoadingState />
            ) : (
              <>
                <div className="mb-10 flex items-end justify-between border-b border-[#1a2a4a] pb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-2 uppercase tracking-tighter">Localized Archives: {state.query}</h2>
                    <p className="text-[#3c558c] text-xs font-mono uppercase">Filtered: No Trailers // Status: Synced to FalconCloud</p>
                  </div>
                </div>

                <div className="movie-grid">
                  {state.results.map((movie, idx) => (
                    <MovieCard 
                      key={idx} 
                      movie={movie} 
                      onPlay={(m) => setActiveMovie(m)} 
                    />
                  ))}
                </div>
              </>
            )}
          </main>
        </div>
      )}

      {/* Video Player Modal */}
      {activeMovie && (
        <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center p-4">
          <div className="absolute inset-0 bg-radial-gradient from-cyan-950/20 to-black opacity-50"></div>
          
          <div className="w-full max-w-5xl relative z-10 border border-cyan-500/30 bg-black shadow-[0_0_50px_rgba(6,182,212,0.1)] rounded-sm overflow-hidden">
            {/* Player Header */}
            <div className="bg-[#001242] p-4 border-b border-cyan-900 flex justify-between items-center">
               <div className="flex items-center gap-3">
                 <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                 <span className="text-cyan-400 text-xs font-mono uppercase tracking-widest">Live Stream: {activeMovie.title} // Decoding Buffer...</span>
               </div>
               <button 
                 onClick={() => setActiveMovie(null)}
                 className="text-[#3c558c] hover:text-white transition-colors"
               >
                 <i className="fas fa-times text-xl"></i>
               </button>
            </div>

            {/* Video Content */}
            <div className="aspect-video bg-zinc-900 relative group">
               {/* Simulated Video Placeholder */}
               <div className="absolute inset-0 flex items-center justify-center">
                  <video 
                    className="w-full h-full object-contain"
                    poster={`https://picsum.photos/seed/${activeMovie.title}/1280/720?grayscale`}
                    controls
                    autoPlay
                  >
                    <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                  {/* Watermark */}
                  <div className="absolute bottom-10 right-10 text-[10px] font-mono text-white/20 select-none pointer-events-none uppercase">
                    Property of FalconTron // Secure Playback ID: {Math.random().toString(36).substr(2, 9)}
                  </div>
               </div>
            </div>

            {/* Player Footer */}
            <div className="bg-black/80 p-6 flex flex-col md:flex-row gap-8">
               <div className="flex-1">
                 <h2 className="text-xl font-bold text-white uppercase mb-2 tracking-tighter">{activeMovie.title}</h2>
                 <p className="text-gray-400 text-sm italic">"{activeMovie.synopsis}"</p>
               </div>
               <div className="w-full md:w-64 space-y-2 border-l border-cyan-900/50 pl-6">
                 <div className="flex justify-between text-[10px] font-mono">
                    <span className="text-[#3c558c]">FILE SIZE:</span>
                    <span className="text-white">{activeMovie.fileSize}</span>
                 </div>
                 <div className="flex justify-between text-[10px] font-mono">
                    <span className="text-[#3c558c]">DURATION:</span>
                    <span className="text-white">{activeMovie.durationMinutes} MIN</span>
                 </div>
                 <div className="flex justify-between text-[10px] font-mono">
                    <span className="text-[#3c558c]">UPLINK:</span>
                    <span className="text-green-400">ENCRYPTED</span>
                 </div>
               </div>
            </div>
          </div>
          
          <button 
            onClick={() => setActiveMovie(null)}
            className="mt-8 text-cyan-500/50 hover:text-cyan-400 text-xs font-mono uppercase tracking-[0.5em] transition-all"
          >
            [ Close Secure Playback ]
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
