import React from 'react';
import { Play, Pause, Heart, BookmarkPlus, MoreHorizontal } from 'lucide-react';
import { useMusic } from '../services/musicContext';
import api from '../services/api';

const toast = {
  success: (msg) => console.log(`Success: ${msg}`), // Log instead of alert for better UX in automated tests
  error: (msg) => console.error(`Error: ${msg}`)
};

const SongCard = ({ song, list }) => {
  const { currentSong, isPlaying, playSong } = useMusic();
  const active = currentSong?._id === song._id;

  return (
    <div className="group relative glass p-3.5 rounded-2xl hover:bg-white/10 transition-all duration-500 hover:-translate-y-1">
      <div className="relative aspect-square rounded-xl overflow-hidden shadow-2xl mb-4">
        <img 
          src={song.coverImage || `https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&q=80`} 
          alt={song.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className={`absolute inset-0 bg-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center ${active && isPlaying ? 'opacity-100 backdrop-blur-[2px]' : ''}`}>
          <button 
            onClick={() => playSong(song, list)}
            className="w-14 h-14 rounded-full bg-violet-600 text-white flex items-center justify-center shadow-xl transform scale-75 group-hover:scale-100 transition-all duration-500 hover:bg-violet-500"
          >
            {active && isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
          </button>
        </div>
        
        {song.genre && (
          <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-bold text-white/90 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
            {song.genre}
          </div>
        )}
      </div>

      <div className="px-1">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <h3 className={`font-bold text-sm truncate pr-2 ${active ? 'text-violet-400' : 'text-white/90'}`}>{song.title}</h3>
            <p className="text-[11px] text-white/40 mt-1 truncate hover:text-white/60 transition-colors cursor-pointer">{song.artist}</p>
          </div>
          <button className="text-white/20 hover:text-white transition-colors">
            <MoreHorizontal size={14} />
          </button>
        </div>
        
        <div className="flex items-center gap-3 mt-4 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
           <button 
             onClick={async (e) => {
               e.stopPropagation();
               try {
                 await api.post(`/songs/${song._id}/like`);
                 toast.success('Added to Liked Songs');
               } catch (err) {
                 toast.error('Failed to like song');
               }
             }}
             className="flex-1 py-1.5 rounded-lg bg-white/5 border border-white/5 text-[10px] uppercase font-bold text-white/60 hover:text-white hover:bg-white/10 transition-all flex items-center justify-center gap-2"
           >
            <Heart size={12} className={active ? 'fill-red-500 text-red-500' : ''} /> Like
          </button>
           <button 
             onClick={async (e) => {
               e.stopPropagation();
               try {
                 await api.post(`/songs/${song._id}/save`);
                 toast.success('Added to Saved Songs');
               } catch (err) {
                 toast.error('Failed to save song');
               }
             }}
             className="p-1.5 rounded-lg bg-white/5 border border-white/5 text-white/60 hover:text-white hover:bg-white/10 transition-all"
           >
            <BookmarkPlus size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SongCard;
