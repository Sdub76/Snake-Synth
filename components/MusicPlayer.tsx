import React, { useEffect, useState } from 'react';
import { Play, Pause, SkipForward, SkipBack, Disc, Activity } from 'lucide-react';
import { Track } from '../types';
import { audioService } from '../services/audioService';

interface MusicPlayerProps {
  onPlayStateChange: (isPlaying: boolean) => void;
}

const AI_TRACKS: Track[] = [
  { id: '1', title: 'NEURAL_DRIFT.wav', artist: 'UNKNOWN_ENTITY', bpm: 120, seed: 12345, waveType: 'sawtooth' },
  { id: '2', title: 'CYBER_PULSE.mp3', artist: 'MAINFRAME_01', bpm: 140, seed: 67890, waveType: 'square' },
  { id: '3', title: 'BINARY_SUNSET.ogg', artist: 'SYS_ADMIN', bpm: 110, seed: 54321, waveType: 'triangle' },
];

const MusicPlayer: React.FC<MusicPlayerProps> = ({ onPlayStateChange }) => {
  const [currentTrackIdx, setCurrentTrackIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [visualizerHeight, setVisualizerHeight] = useState<number[]>(new Array(16).fill(5));

  const currentTrack = AI_TRACKS[currentTrackIdx];

  const togglePlay = () => {
    if (isPlaying) {
      audioService.pause();
    } else {
      audioService.playTrack(currentTrack);
    }
    setIsPlaying(!isPlaying);
  };

  const nextTrack = () => {
    const nextIdx = (currentTrackIdx + 1) % AI_TRACKS.length;
    setCurrentTrackIdx(nextIdx);
    if (isPlaying) {
      audioService.playTrack(AI_TRACKS[nextIdx]);
    }
  };

  const prevTrack = () => {
    const prevIdx = (currentTrackIdx - 1 + AI_TRACKS.length) % AI_TRACKS.length;
    setCurrentTrackIdx(prevIdx);
    if (isPlaying) {
      audioService.playTrack(AI_TRACKS[prevIdx]);
    }
  };

  useEffect(() => {
    onPlayStateChange(isPlaying);
  }, [isPlaying, onPlayStateChange]);

  useEffect(() => {
    let interval: number;
    if (isPlaying) {
      interval = window.setInterval(() => {
        setVisualizerHeight(prev => prev.map(() => Math.random() * 90 + 5));
      }, 80);
    } else {
      setVisualizerHeight(new Array(16).fill(5));
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="w-full max-w-md bg-black border-2 border-neon-yellow p-1 shadow-[8px_8px_0px_#FFFF00] relative group">
      {/* Decorative Label */}
      <div className="absolute -top-3 right-4 bg-neon-yellow text-black font-pixel text-[10px] px-2 py-0.5">
        AUDIO_STREAM_INJECTOR
      </div>

      <div className="border border-neon-yellow/30 p-4 flex flex-col gap-4">
        
        {/* Track Display */}
        <div className="flex gap-4">
          <div className="w-20 h-20 border-2 border-neon-cyan bg-black flex items-center justify-center relative overflow-hidden">
             {isPlaying && <div className="absolute inset-0 bg-neon-cyan/20 animate-pulse"></div>}
             <Disc className={`w-10 h-10 text-neon-cyan ${isPlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '3s' }} />
          </div>
          
          <div className="flex-1 overflow-hidden font-terminal flex flex-col justify-center">
             <div className="text-neon-magenta text-xs mb-1">NOW_PLAYING //</div>
             <h3 className="text-xl text-white truncate animate-pulse tracking-wide">{currentTrack.title}</h3>
             <div className="flex justify-between items-center mt-2 text-gray-400 text-sm">
                <span>{currentTrack.artist}</span>
                <span className="text-neon-yellow border border-neon-yellow px-1 text-xs">{currentTrack.bpm}_BPM</span>
             </div>
          </div>
        </div>

        {/* Raw Data Visualizer */}
        <div className="h-16 border-x border-neon-cyan/50 bg-black/50 flex items-end justify-between px-1 gap-1">
          {visualizerHeight.map((h, i) => (
            <div 
              key={i}
              style={{ height: `${h}%` }}
              className="flex-1 bg-neon-cyan hover:bg-white transition-colors duration-75"
            ></div>
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between border-t-2 border-dashed border-gray-700 pt-4">
          <div className="flex items-center gap-2 text-neon-magenta text-xs font-pixel">
             <Activity className="w-4 h-4" />
             {isPlaying ? 'STREAMING' : 'IDLE'}
          </div>

          <div className="flex items-center gap-6">
             <button onClick={prevTrack} className="text-neon-yellow hover:text-white transition-colors active:scale-95">
                <SkipBack className="w-6 h-6" />
             </button>

             <button 
               onClick={togglePlay}
               className={`w-12 h-12 flex items-center justify-center border-2 border-neon-magenta ${isPlaying ? 'bg-neon-magenta text-black' : 'bg-transparent text-neon-magenta'} hover:bg-white hover:text-black hover:border-white transition-all active:scale-90`}
             >
                {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
             </button>

             <button onClick={nextTrack} className="text-neon-yellow hover:text-white transition-colors active:scale-95">
                <SkipForward className="w-6 h-6" />
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;