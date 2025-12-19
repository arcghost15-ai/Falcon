
import React, { useState, useEffect } from 'react';
import { Movie } from '../types';

interface MovieCardProps {
  movie: Movie;
  onPlay: (movie: Movie) => void;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, onPlay }) => {
  const [posterUrl, setPosterUrl] = useState<string>('');
  const [loadingPoster, setLoadingPoster] = useState(true);

  useEffect(() => {
    let mounted = true;
    const fetchPoster = async () => {
      setLoadingPoster(true);
      const url = `https://picsum.photos/seed/${encodeURIComponent(movie.title)}/300/450?grayscale`;
      if (mounted) {
        setPosterUrl(url);
        setLoadingPoster(false);
      }
    };
    fetchPoster();
    return () => { mounted = false; };
  }, [movie.title]);

  const statusColors = {
    CLOUD_SYNCED: 'text-green-400',
    SEEDING: 'text-blue-400',
    LOCATING: 'text-yellow-500'
  };

  return (
    <div className="relative group bg-[#001242]/20 border border-[#1a2a4a] rounded-sm overflow-hidden hover:border-cyan-500/50 transition-all flex flex-col">
      <div className="aspect-[2/3] relative overflow-hidden bg-black/40">
        {loadingPoster ? (
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-6 h-6 border-t-2 border-cyan-500 rounded-full animate-spin"></div>
          </div>
        ) : (
          <img 
            src={posterUrl} 
            alt={movie.title}
            className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity"
          />
        )}
        <div className="absolute top-2 left-2 bg-black/80 px-2 py-0.5 rounded text-[9px] font-mono border border-cyan-900 text-cyan-400 uppercase">
          {movie.fileSize}
        </div>
        <div className="absolute top-2 right-2 bg-black/80 px-2 py-0.5 rounded text-cyan-400 text-[10px] font-mono border border-cyan-900">
          S:{movie.seeders}
        </div>
        
        {/* Play Overlay */}
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
           <button 
             onClick={() => onPlay(movie)}
             className="w-16 h-16 rounded-full border-2 border-cyan-500 flex items-center justify-center bg-cyan-500/10 hover:bg-cyan-500/20 transition-all group/btn"
           >
             <i className="fas fa-play text-cyan-500 text-2xl group-hover/btn:scale-125 transition-transform"></i>
           </button>
        </div>
      </div>

      <div className="p-3 border-t border-[#1a2a4a] flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-1">
          <h3 className="text-sm font-bold text-white uppercase truncate tracking-tight flex-1">{movie.title}</h3>
          <span className={`text-[8px] font-bold ${statusColors[movie.assetStatus] || 'text-gray-500'} ml-2`}>
            [{movie.assetStatus.replace('_', ' ')}]
          </span>
        </div>
        <p className="text-[#3c558c] text-[9px] font-mono mb-2 uppercase">
          {movie.year} // {movie.duration || `${movie.durationMinutes} MIN`} // {movie.director}
        </p>
        
        <p className="text-gray-400 text-[10px] line-clamp-2 leading-relaxed h-8 mb-3 italic">
          "{movie.synopsis}"
        </p>

        <div className="mt-auto pt-3 border-t border-[#1a2a4a]/50">
          <div className="flex items-center justify-between text-[8px] text-[#3c558c] font-bold uppercase">
             <span>BIT-LINK: {movie.magnetLink?.slice(0, 12) || '42A8F...'}</span>
             <button onClick={() => onPlay(movie)} className="text-cyan-400 hover:text-white">INITIATE STREAM</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
