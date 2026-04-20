import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import api from '../services/api';
import SongCard from '../components/SongCard';
import { Search as SearchIcon } from 'lucide-react';

const SearchResults = () => {
  const [results, setResults] = useState({ songs: [], artists: [] });
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const query = new URLSearchParams(location.search).get('q') || '';

  useEffect(() => {
    if (query) {
      handleSearch(query);
    }
  }, [query]);

  const handleSearch = async (q) => {
    setLoading(true);
    try {
      const { data } = await api.get(`/search?q=${q}`);
      setResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-10 max-w-7xl mx-auto">
      <div className="flex items-center gap-4 mb-10">
        <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40">
          <SearchIcon size={32} />
        </div>
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter">
            {query ? `Search Results for "${query}"` : 'Discover Something New'}
          </h1>
          <p className="text-white/40 font-medium">Found {results.songs.length} tracks and {results.artists.length} artists</p>
        </div>
      </div>

      {results.songs.length > 0 && (
        <div className="mb-14">
          <h2 className="text-xl font-bold text-white mb-6 px-2">Songs</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
            {results.songs.map((song) => (
              <SongCard key={song._id} song={song} list={results.songs} />
            ))}
          </div>
        </div>
      )}

      {results.artists.length > 0 && (
        <div className="mb-14">
          <h2 className="text-xl font-bold text-white mb-6 px-2">Artists</h2>
           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
            {results.artists.map((artist) => (
              <div key={artist._id} className="glass p-4 rounded-3xl text-center group transition-all hover:bg-white/10">
                <div className="w-full aspect-square rounded-full overflow-hidden mb-4 border-2 border-white/5 group-hover:border-violet-500/30 transition-all">
                  <img src={artist.image || `https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&q=80`} alt={artist.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <h3 className="font-bold text-white group-hover:text-violet-400 transition-colors">{artist.name}</h3>
                <p className="text-[10px] text-white/30 uppercase font-bold tracking-widest mt-1">Artist</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {!loading && query && results.songs.length === 0 && results.artists.length === 0 && (
        <div className="py-20 text-center glass rounded-[40px] border border-white/5">
           <p className="text-white/30 font-bold text-xl uppercase tracking-widest">No results found</p>
           <p className="text-white/10 mt-2">Try different keywords or check your spelling</p>
        </div>
      )}
    </div>
  );
};

export default SearchResults;
