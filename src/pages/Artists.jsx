import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';
import { Mic2, Users } from 'lucide-react';

const Artists = () => {
  const [artists, setArtists] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchArtists = async () => {
      try {
        const { data } = await api.get('/artists');
        setArtists(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchArtists();
  }, []);

  return (
    <div className="p-10 max-w-7xl mx-auto">
      <div className="flex items-center gap-4 mb-10">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white shadow-xl shadow-indigo-500/20">
          <Mic2 size={32} />
        </div>
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter">Artists</h1>
          <p className="text-white/40 font-medium">Discover your favorite creators</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-8">
        {artists.map((artist) => (
          <div 
            key={artist._id} 
            onClick={() => navigate(`/artists/${artist.name}`)}
            className="group glass p-5 rounded-[40px] text-center cursor-pointer transition-all hover:bg-white/10 hover:-translate-y-2 border border-white/5 active:scale-95 duration-500"
          >
             <div className="relative mb-5 mx-auto">
                 <div className="w-full aspect-square rounded-full overflow-hidden border-4 border-white/5 group-hover:border-violet-500/40 transition-colors shadow-2xl overflow-hidden">
                    <img src={artist.image || `https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&q=80`} alt={artist.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                 </div>
                 <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-full"></div>
             </div>
             <h3 className="font-bold text-white text-lg group-hover:text-violet-400 transition-colors mb-1">{artist.name}</h3>
             <p className="text-[10px] text-white/30 uppercase font-black tracking-[0.2em]">Artist</p>
          </div>
        ))}
        {!loading && artists.length === 0 && (
          <div className="col-span-full py-20 text-center glass rounded-[40px] border border-white/5">
            <Users className="mx-auto text-white/10 mb-4" size={48} />
             <p className="text-white/30 font-bold text-xl uppercase tracking-widest">No artists found</p>
             <p className="text-white/10 mt-2">The creative list is empty right now</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Artists;
