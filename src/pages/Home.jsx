import React, { useState, useEffect } from 'react';
import api from '../services/api';
import SongCard from '../components/SongCard';
import { Sparkles, TrendingUp, Music, Star, Zap, Play } from 'lucide-react';

const Home = () => {
  const [recommended, setRecommended] = useState([]);
  const [trending, setTrending] = useState([]);
  const [newReleases, setNewReleases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [rec, trend, all] = await Promise.all([
          api.get('/songs/recommended'),
          api.get('/songs/trending'),
          api.get('/songs')
        ]);
        setRecommended(rec.data);
        setTrending(trend.data);
        setNewReleases(all.data.slice(0, 10));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const Section = ({ title, icon: Icon, songs, subtitle }) => (
    <div className="mb-14">
      <div className="flex items-end justify-between mb-8 px-2">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500/20 to-blue-500/20 flex items-center justify-center border border-violet-500/30">
               <Icon size={18} className="text-violet-400" />
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">{title}</h2>
          </div>
          <p className="text-sm text-white/30 ml-10">{subtitle}</p>
        </div>
        <button className="text-xs font-bold text-violet-400 hover:text-violet-300 transition-colors uppercase tracking-widest px-4 py-1.5 rounded-full border border-violet-500/20 hover:bg-violet-500/5">View All</button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
        {songs.map((song) => (
          <SongCard key={song._id} song={song} list={songs} />
        ))}
        {songs.length === 0 && Array(6).fill(0).map((_, i) => (
          <div key={i} className="aspect-[4/5] glass rounded-3xl animate-pulse bg-white/5"></div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* Hero Banner */}
      <div className="mb-14 relative h-72 rounded-[40px] overflow-hidden group">
        <img 
          src="https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=2070&auto=format&fit=crop" 
          alt="Hero" 
          className="w-full h-full object-cover brightness-50 group-hover:scale-105 transition-transform duration-[2000ms]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent"></div>
        <div className="absolute bottom-10 left-12">
          <div className="flex items-center gap-2 mb-4 bg-white/10 backdrop-blur-md border border-white/10 w-max px-3 py-1 rounded-full">
            <Zap size={14} className="text-yellow-400" />
            <span className="text-[10px] font-bold text-white uppercase tracking-widest">Featured Album</span>
          </div>
          <h1 className="text-5xl font-black text-white mb-4 tracking-tighter">Midnight Grooves</h1>
          <p className="text-white/60 max-w-lg text-sm mb-6 leading-relaxed">Experience the ultimate collection of lo-fi and deep house tracks curated for your late night sessions.</p>
          <div className="flex gap-4">
            <button className="px-8 py-3 bg-violet-600 text-white font-bold rounded-2xl hover:bg-violet-500 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-violet-600/20 flex items-center gap-2">
              <Play size={18} fill="white" /> Listen Now
            </button>
             <button className="px-8 py-3 glass text-white font-bold rounded-2xl hover:bg-white/10 hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
              <Star size={18} /> Add to Library
            </button>
          </div>
        </div>
      </div>

      <Section 
        title="Recommended" 
        icon={Sparkles} 
        songs={recommended} 
        subtitle="Based on your listening history and preferences"
      />
      
      <Section 
        title="Trending Now" 
        icon={TrendingUp} 
        songs={trending} 
        subtitle="What the world is listening to right now"
      />

       <Section 
        title="New Releases" 
        icon={Music} 
        songs={newReleases} 
        subtitle="Fresh tracks added to the collection"
      />
    </div>
  );
};

export default Home;
