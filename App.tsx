import React, { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Terminal, Cpu, Play } from 'lucide-react';

const App: React.FC = () => {
  const [score, setScore] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  return (
    <div className="min-h-screen bg-black text-neon-cyan flex flex-col items-center justify-center p-4 relative overflow-hidden font-terminal selection:bg-neon-magenta selection:text-white">
      
      {/* Decorative Matrix Background */}
      <div className="absolute inset-0 pointer-events-none opacity-10" style={{
        backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(0, 255, 255, .3) 25%, rgba(0, 255, 255, .3) 26%, transparent 27%, transparent 74%, rgba(0, 255, 255, .3) 75%, rgba(0, 255, 255, .3) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(0, 255, 255, .3) 25%, rgba(0, 255, 255, .3) 26%, transparent 27%, transparent 74%, rgba(0, 255, 255, .3) 75%, rgba(0, 255, 255, .3) 76%, transparent 77%, transparent)',
        backgroundSize: '50px 50px'
      }}></div>

      {/* Main Header */}
      <header className="mb-12 text-center z-10 w-full max-w-6xl border-b-4 border-neon-magenta pb-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-left">
          <h1 className="text-4xl md:text-5xl font-pixel text-neon-yellow mb-2 tracking-tight glitch-wrapper">
             <span className="glitch-text" data-text="S.N.A.K.E._PROTOCOL">S.N.A.K.E._PROTOCOL</span>
          </h1>
          <div className="flex items-center gap-2 text-neon-magenta font-pixel text-xs">
            <Cpu className="w-4 h-4 animate-spin" />
            <span>SYS.STATUS: <span className="text-neon-cyan">ONLINE</span></span>
            <span> // </span>
            <span>VER: <span className="text-neon-cyan">2.0.77</span></span>
          </div>
        </div>
        
        {/* Score Data Block */}
        <div className="bg-neon-dark border-2 border-neon-cyan p-2 shadow-[4px_4px_0px_#FF00FF]">
           <div className="flex flex-col items-end px-4 py-2 bg-neon-cyan/10">
             <span className="text-xs font-pixel text-neon-magenta mb-1">DATA_FRAGMENTS_COLLECTED</span>
             <div className="font-pixel text-4xl text-white tracking-widest drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]">
               {score.toString().padStart(4, '0')}
             </div>
           </div>
        </div>
      </header>

      {/* Main Grid */}
      <div className="z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start max-w-6xl w-full">
        
        {/* Module 1: Game Viewport */}
        <div className="flex flex-col gap-2 order-2 lg:order-1">
           <div className="flex justify-between items-end mb-1 border-b border-neon-cyan/50 pb-1">
             <span className="font-pixel text-xs text-neon-cyan">VIEWPORT_MAIN</span>
             <span className="font-terminal text-lg animate-pulse text-neon-magenta">● REC</span>
           </div>
           
           <div className="relative border-4 border-neon-cyan bg-black shadow-[0_0_20px_rgba(0,255,255,0.2)]">
              {/* Corner Accents */}
              <div className="absolute -top-1 -left-1 w-4 h-4 border-t-4 border-l-4 border-neon-magenta z-20"></div>
              <div className="absolute -top-1 -right-1 w-4 h-4 border-t-4 border-r-4 border-neon-magenta z-20"></div>
              <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-4 border-l-4 border-neon-magenta z-20"></div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-4 border-r-4 border-neon-magenta z-20"></div>
              
              <SnakeGame 
                onScoreChange={setScore} 
                gameActive={isMusicPlaying} 
              />
           </div>
           
           <div className="text-right font-terminal text-xs text-gray-500 mt-1">
              RENDER_ENGINE: CANVAS_2D // LATENCY: 12ms
           </div>
        </div>

        {/* Module 2: Control Panel */}
        <div className="flex flex-col gap-8 order-1 lg:order-2">
           
           {/* Instructions Terminal */}
           <div className="border-2 border-neon-magenta bg-black p-4 relative shadow-[4px_4px_0px_#00FFFF]">
             <div className="absolute -top-3 left-4 bg-black px-2 font-pixel text-xs text-neon-magenta">
               EXECUTION_PARAMETERS
             </div>
             
             <div className="font-terminal text-xl space-y-2 leading-relaxed text-gray-300">
               <p>> INIT_SEQUENCE: <span className="text-white">PRESS_ARROWS</span></p>
               <p>> PAUSE_ROUTINE: <span className="text-neon-yellow">SPACE_BAR</span></p>
               <p>> OBJECTIVE: <span className="text-neon-cyan">CONSUME_ENERGY_NODES</span></p>
               
               <div className="mt-4 pt-4 border-t border-dashed border-gray-700">
                 {!isMusicPlaying ? (
                    <div className="flex items-center gap-3 text-neon-yellow animate-pulse">
                      <Terminal className="w-5 h-5" />
                      <span>WAITING_FOR_AUDIO_SYNC...</span>
                    </div>
                 ) : (
                    <div className="flex items-center gap-3 text-neon-cyan">
                       <Terminal className="w-5 h-5" />
                       <span>SYNC_ESTABLISHED</span>
                    </div>
                 )}
               </div>
             </div>
           </div>

           {/* Audio Interface */}
           <div className="relative">
              <div className="absolute -left-4 top-1/2 w-8 h-[2px] bg-neon-cyan"></div>
              <MusicPlayer onPlayStateChange={setIsMusicPlaying} />
           </div>
           
        </div>

      </div>

      {/* Footer System Status */}
      <footer className="fixed bottom-0 w-full bg-neon-dark border-t border-neon-cyan/30 p-2 z-20 flex justify-between px-4 font-terminal text-sm text-gray-500 uppercase">
        <div className="flex gap-4">
          <span>MEM: 64MB</span>
          <span>CPU: 12%</span>
        </div>
        <div className="animate-pulse text-neon-magenta">
          SYSTEM_CONNECTED
        </div>
      </footer>
    </div>
  );
};

export default App;