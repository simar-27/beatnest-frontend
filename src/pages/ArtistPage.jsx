import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import SongCard from '../components/SongCard';
import { Mic2, Play, Users, Music } from 'lucide-react';
import { useMusic } from '../services/musicContext';

const ArtistPage = () => {
  const { name } = useParams();
  const [artist, setArtist] = useState(null);
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { playSong } = useMusic();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data: allArtists } = await api.get('/artists');
        const currentArtist = allArtists.find(a => a.name === name);
        setArtist(currentArtist);
        
        const { data: artistSongs } = await api.get(`/songs/artist/${name}`);
        setSongs(artistSongs);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [name]);

  if (loading) return null;

  return (
    <div className="min-h-screen">
       {/* Banner */}
      <div className="relative h-[400px] w-full">
        <img 
          src={artist?.image || `https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=2070&auto=format&fit=crop`} 
          className="w-full h-full object-cover brightness-[0.4]"
          alt={artist?.name}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-zinc-950/40 to-transparent"></div>
        
        <div className="absolute bottom-10 left-12">
           <div className="flex items-center gap-4 mb-6">
              <div className="w-1.5 h-6 bg-violet-600 rounded-full"></div>
              <span className="text-sm font-bold text-violet-400 uppercase tracking-widest">Verified Artist</span>
           </div>
           <h1 className="text-7xl font-black text-white tracking-tighter mb-4">{name}</h1>
           <div className="flex items-center gap-6 text-white/60 font-medium">
              <div className="flex items-center gap-2">
                 <Users size={18} />
                 <span>1.4M Monthly Listeners</span>
              </div>
               <div className="flex items-center gap-2">
                 <Music size={18} />
                 <span>{songs.length} Tracks</span>
              </div>
           </div>
        </div>
      </div>

      <div className="px-12 py-12 max-w-7xl mx-auto">
        <div className="flex gap-4 mb-12">
           <button 
            onClick={() => songs.length > 0 && playSong(songs[0], songs)}
            className="w-14 h-14 rounded-full bg-violet-600 text-white flex items-center justify-center shadow-xl shadow-violet-600/20 hover:scale-110 active:scale-95 transition-all"
           >
              <Play size={24} fill="white" className="ml-1" />
           </button>
           <button className="px-8 py-3 glass text-white font-bold rounded-2xl hover:bg-white/10 hover:scale-105 active:scale-95 transition-all outline outline-1 outline-white/10">Follow</button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
               <h2 className="text-2xl font-bold text-white mb-8">Popular Tracks</h2>
               <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                 {songs.map((song) => (
                    <SongCard key={song._id} song={song} list={songs} />
                 ))}
                 {songs.length === 0 && (
                   <p className="text-white/20 italic ml-2">No tracks uploaded by this artist yet.</p>
                 )}
               </div>
            </div>

            <div className="lg:col-span-1">
               <h2 className="text-2xl font-bold text-white mb-8">About {name}</h2>
               <div className="glass p-8 rounded-[40px] border border-white/5 relative overflow-hidden">
                  <p className="text-white/60 leading-relaxed text-sm mb-4">
                    {artist?.bio || `${name} is a creative force in the modern music scene, blending unique sounds and rhythmic textures to create unforgettable experiences.`}
                  </p>
                  <div className="pt-6 border-t border-white/5 flex justify-between items-center mt-6">
                    <div>
                        <p className="text-xs font-bold text-white/30 uppercase tracking-widest mb-1">Born</p>
                        <p className="text-sm text-white font-medium">New York, US</p>
                    </div>
                     <div className="w-10 h-10 rounded-xl bg-violet-600/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
                        <Mic2 size={18} />
                     </div>
                  </div>
               </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ArtistPage;
