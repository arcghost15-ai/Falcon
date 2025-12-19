
import React, { useState, useEffect } from 'react';

const LoadingState: React.FC = () => {
  const [logs, setLogs] = useState<string[]>([]);
  
  const crawlingSteps = [
    "INITIALIZING TECHNOLOGY CRAWLER V4.2...",
    "ESTABLISHING SECURE TUNNEL TO GLOBAL DATABASES...",
    "BYPASSING REGIONAL CONTENT FIREWALLS...",
    "CRAWLING SOURCE: IMDB DATA CLUSTERS...",
    "SCRAPING METADATA FROM ROTTEN TOMATOES...",
    "EXTRACTING PRODUCTION TECH SPECS...",
    "ANALYZING CINEMATOGRAPHIC ASSETS...",
    "CROSS-REFERENCING BOX OFFICE API NODES...",
    "DECRYPTING PROPRIETARY STUDIO LOGS...",
    "MAPPING ACTOR DISCOGRAPHY...",
    "CALCULATING SEC-LVL RATING VECTORS...",
    "FINALIZING UPLINK TO GEMINI NEURAL CORE..."
  ];

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < crawlingSteps.length) {
        setLogs(prev => [...prev.slice(-8), crawlingSteps[index]]);
        index++;
      }
    }, 600);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full py-12 flex flex-col items-center justify-center">
      {/* Radar Animation */}
      <div className="relative w-24 h-24 mb-10">
        <div className="absolute inset-0 border border-cyan-900 rounded-full"></div>
        <div className="absolute inset-0 border-t border-cyan-400 rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_10px_#22d3ee] animate-pulse"></div>
        </div>
      </div>

      {/* Terminal Console */}
      <div className="w-full max-w-2xl bg-black border border-[#1a2a4a] p-4 rounded shadow-2xl overflow-hidden">
        <div className="flex items-center gap-2 mb-3 pb-2 border-b border-[#1a2a4a]">
          <div className="w-2 h-2 rounded-full bg-red-900"></div>
          <div className="w-2 h-2 rounded-full bg-yellow-900"></div>
          <div className="w-2 h-2 rounded-full bg-green-900"></div>
          <span className="text-[9px] font-mono text-[#3c558c] ml-2 uppercase tracking-widest">FalconTron Crawler Active</span>
        </div>
        <div className="font-mono text-[10px] space-y-1 h-32 overflow-hidden">
          {logs.map((log, i) => (
            <div key={i} className="flex gap-2">
              <span className="text-[#3c558c] shrink-0">[{new Date().toLocaleTimeString()}]</span>
              <span className={i === logs.length - 1 ? "text-cyan-400 animate-pulse" : "text-gray-500"}>
                {i === logs.length - 1 ? "> " : "  "} {log}
              </span>
            </div>
          ))}
          {logs.length < crawlingSteps.length && (
            <div className="text-cyan-400 animate-pulse">_</div>
          )}
        </div>
      </div>
      
      <div className="mt-6 text-center">
        <p className="text-[#3c558c] text-[10px] font-mono uppercase tracking-[0.2em]">
          Technology Crawler: <span className="text-cyan-400">Searching Information...</span>
        </p>
      </div>
    </div>
  );
};

export default LoadingState;
