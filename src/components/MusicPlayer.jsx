import React, { useState, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Repeat, Shuffle, Volume2, Heart, Share2, ListMusic } from 'lucide-react';
import { useMusic } from '../services/musicContext';

const MusicPlayer = () => {
  const { currentSong, isPlaying, playSong, nextSong, prevSong, audioRef, setIsPlaying } = useMusic();
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    
    const updateProgress = () => {
      setCurrentTime(audio.currentTime);
      setProgress((audio.currentTime / audio.duration) * 100);
    };

    const setAudioData = () => {
      setDuration(audio.duration);
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('loadedmetadata', setAudioData);
    
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('loadedmetadata', setAudioData);
    };
  }, [currentSong]);

  const handleProgressChange = (e) => {
    const val = parseFloat(e.target.value);
    setProgress(val);
    audioRef.current.currentTime = (val / 100) * audioRef.current.duration;
  };

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    audioRef.current.volume = val;
  };

  const formatTime = (time) => {
    if (isNaN(time)) return '0:00';
    const min = Math.floor(time / 60);
    const sec = Math.floor(time % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  };

  if (!currentSong) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 glass backdrop-blur-2xl border-t border-white/5 px-6 py-4 flex items-center justify-between z-50">
      {/* Song Info */}
      <div className="flex items-center gap-4 w-1/4">
        <div className="w-14 h-14 rounded-xl overflow-hidden shadow-lg shadow-black/40 group relative">
          <img src={currentSong.coverImage || '/placeholder-album.jpg'} alt={currentSong.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </div>
        <div>
          <h4 className="font-semibold text-white/95 truncate max-w-[180px]">{currentSong.title}</h4>
          <p className="text-xs text-white/40 truncate max-w-[150px]">{currentSong.artist}</p>
        </div>
        <button className="text-white/40 hover:text-red-500 transition-colors ml-2">
          <Heart size={18} />
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center gap-2 w-2/4 max-w-2xl px-10">
        <div className="flex items-center gap-8">
          <button className="text-white/30 hover:text-white transition-colors">
            <Shuffle size={18} />
          </button>
          <button onClick={prevSong} className="text-white/60 hover:text-white transition-all transform hover:scale-110">
            <SkipBack size={24} fill="currentColor" />
          </button>
          <button 
            onClick={() => playSong(currentSong)}
            className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-xl shadow-white/10"
          >
            {isPlaying ? <Pause size={24} fill="black" /> : <Play size={24} fill="black" className="ml-1" />}
          </button>
          <button onClick={nextSong} className="text-white/60 hover:text-white transition-all transform hover:scale-110">
            <SkipForward size={24} fill="currentColor" />
          </button>
          <button className="text-white/30 hover:text-white transition-colors">
            <Repeat size={18} />
          </button>
        </div>
        
        <div className="w-full flex items-center gap-3 mt-1">
          <span className="text-[10px] text-white/40 w-8">{formatTime(currentTime)}</span>
          <div className="flex-1 group relative flex items-center">
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={progress}
              onChange={handleProgressChange}
              className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer outline-none overflow-hidden"
              style={{
                backgroundImage: `linear-gradient(to right, #8b5cf6 ${progress}%, #1f2937 ${progress}%)`
              }}
            />
          </div>
          <span className="text-[10px] text-white/40 w-8">{formatTime(duration)}</span>
        </div>
      </div>

      {/* Volume & Extras */}
      <div className="flex items-center gap-6 w-1/4 justify-end">
        <button className="text-white/40 hover:text-white transition-colors">
          <Share2 size={18} />
        </button>
        <button className="text-white/40 hover:text-white transition-colors">
          <ListMusic size={20} />
        </button>
        <div className="flex items-center gap-2 group">
          <Volume2 size={18} className="text-white/40 group-hover:text-white transition-colors" />
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.01"
            value={volume}
            onChange={handleVolumeChange}
            className="w-24 h-1 bg-white/10 rounded-full appearance-none cursor-pointer outline-none"
             style={{
                backgroundImage: `linear-gradient(to right, #3b82f6 ${volume * 100}%, #1f2937 ${volume * 100}%)`
              }}
          />
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;
