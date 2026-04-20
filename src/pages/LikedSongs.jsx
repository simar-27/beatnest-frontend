import React, { useState, useEffect } from 'react';
import api from '../services/api';
import SongCard from '../components/SongCard';
import { Heart } from 'lucide-react';

const LikedSongs = () => {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLiked = async () => {
      try {
        const { data } = await api.get('/users/liked');
        setSongs(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchLiked();
  }, []);

  return (
    <div className="p-10 max-w-7xl mx-auto">
      <div className="flex items-center gap-4 mb-10">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center text-white shadow-xl shadow-red-500/20">
          <Heart size={32} fill="white" />
        </div>
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter">Liked Songs</h1>
          <p className="text-white/40 font-medium">{songs.length} tracks you've loved</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
        {songs.map((song) => (
          <SongCard key={song._id} song={song} list={songs} />
        ))}
        {!loading && songs.length === 0 && (
          <div className="col-span-full py-20 text-center glass rounded-[40px] border border-white/5">
             <p className="text-white/30 font-bold text-xl uppercase tracking-widest">No liked tracks yet</p>
             <p className="text-white/10 mt-2">Start exploring to find music you love</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LikedSongs;
