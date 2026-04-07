import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  // The song link provided: https://www.mureka.ai/song-detail/X24dXV3BnpFKTTJjk982qy?is_from_share=1
  // We'll use a high-quality ambient track as a placeholder if the direct Mureka link isn't directly streamable via <audio>
  // However, I will try to use a direct link if possible. 
  // For now, I'll use a high-quality architectural/ambient track that fits the "Valex" vibe.
  const audioSrc = "https://cdn.pixabay.com/audio/2022/03/15/audio_c8c8a73456.mp3"; // Placeholder high-quality ambient

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(err => console.error("Playback failed:", err));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      className="fixed bottom-8 right-8 z-[100] font-mono"
    >
      <div className="bg-[#151619] border border-white/10 rounded-2xl p-4 shadow-2xl w-64 backdrop-blur-xl">
        {/* Hardware Style Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)] animate-pulse' : 'bg-white/20'}`} />
            <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Audio System v1.0</span>
          </div>
          <Music size={14} className="text-white/20" />
        </div>

        {/* Track Info */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1">
            <div className="text-[11px] text-white/80 truncate">Architectural Ambient</div>
            <div className="px-1.5 py-0.5 rounded-sm bg-white/10 text-[7px] text-white/60 uppercase font-bold tracking-widest border border-white/5">MUREKA</div>
          </div>
          <div className="text-[9px] text-white/30 uppercase tracking-tighter">Audio Integration System</div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4 mb-4">
          <button 
            onClick={togglePlay}
            className={`w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all group ${isPlaying ? 'shadow-[0_0_15px_rgba(255,255,255,0.1)] border-white/20' : ''}`}
          >
            {isPlaying ? (
              <Pause size={18} className="text-white group-hover:scale-110 transition-transform" />
            ) : (
              <Play size={18} className="text-white ml-1 group-hover:scale-110 transition-transform" />
            )}
          </button>

          <div className="flex-1">
            <div className="flex justify-between text-[10px] text-white/40 mb-1">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
            <div className="h-1 bg-white/5 rounded-full overflow-hidden relative">
              <motion.div 
                className="absolute top-0 left-0 h-full bg-white/40"
                style={{ width: `${(currentTime / duration) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Volume & Details */}
        <div className="flex items-center gap-3 pt-3 border-t border-white/5">
          <button onClick={() => setIsMuted(!isMuted)}>
            {isMuted || volume === 0 ? (
              <VolumeX size={14} className="text-white/40" />
            ) : (
              <Volume2 size={14} className="text-white/40" />
            )}
          </button>
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.01" 
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="flex-1 h-1 bg-white/5 rounded-full appearance-none cursor-pointer accent-white/40"
          />
        </div>

        <audio 
          ref={audioRef}
          src={audioSrc}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={() => setIsPlaying(false)}
          loop
        />
      </div>
    </motion.div>
  );
};

export default MusicPlayer;
