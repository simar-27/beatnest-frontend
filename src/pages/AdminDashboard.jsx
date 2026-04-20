import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Upload, Music, Trash2, Plus, BarChart3, Users, PlaySquare, CheckCircle2 } from 'lucide-react';

const AdminDashboard = () => {
  const [songs, setSongs] = useState([]);
  const [artists, setArtists] = useState([]);
  const [stats, setStats] = useState({ totalSongs: 0, totalUsers: 0, mostPlayed: [] });
  const [formData, setFormData] = useState({ title: '', artist: '', genre: '', album: '', duration: '', coverImage: '' });
  const [artistData, setArtistData] = useState({ name: '', bio: '', image: '' });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    fetchSongs();
    fetchArtists();
  }, []);

  const fetchSongs = async () => {
    try {
      const { data } = await api.get('/songs');
      setSongs(data);
      setStats((prev) => ({
        ...prev,
        totalSongs: data.length,
        mostPlayed: [...data].sort((a, b) => b.playCount - a.playCount).slice(0, 5)
      }));
    } catch (err) {
      console.error(err);
    }
  };

  const fetchArtists = async () => {
    try {
      const { data } = await api.get('/artists');
      setArtists(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleArtistSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/artists', artistData);
      setMsg('Artist added successfully!');
      setArtistData({ name: '', bio: '', image: '' });
      fetchArtists();
      setTimeout(() => setMsg(''), 3000);
    } catch (err) {
      setMsg('Failed to add artist');
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      setMsg('Please select an audio file first!');
      setTimeout(() => setMsg(''), 3000);
      return;
    }
    setLoading(true);
    const data = new FormData();
    data.append('title', formData.title);
    data.append('artist', formData.artist);
    data.append('genre', formData.genre);
    data.append('album', formData.album);
    data.append('duration', formData.duration);
    data.append('coverImage', formData.coverImage);
    data.append('songFile', file);

    try {
      await api.post('/songs', data);
      setMsg('Song uploaded successfully!');
      setFormData({ title: '', artist: '', genre: '', album: '', duration: '', coverImage: '' });
      setFile(null);
      fetchSongs();
      setTimeout(() => setMsg(''), 3000);
    } catch (err) {
      setMsg('Upload failed');
    } finally {
      setLoading(false);
    }
  };

  const deleteSong = async (id) => {
    if (window.confirm('Delete this track?')) {
      try {
        await api.delete(`/songs/${id}`);
        fetchSongs();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const StatCard = ({ icon: Icon, label, value, color }) => (
    <div className="glass p-6 rounded-[32px] flex items-center gap-5 border border-white/5 relative overflow-hidden group">
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-${color}-500/10 transition-transform group-hover:scale-110`} style={{ backgroundColor: color }}>
        <Icon size={24} />
      </div>
      <div>
        <p className="text-xs font-bold text-white/30 uppercase tracking-widest">{label}</p>
        <p className="text-2xl font-black text-white">{value}</p>
      </div>
    </div>
  );

  return (
    <div className="p-10 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter mb-2">Creator Hub</h1>
          <p className="text-white/40 font-medium">Manage your musical universe from one place</p>
        </div>
        <div className="flex gap-4">
           {msg && <div className="flex items-center gap-2 bg-emerald-500/10 text-emerald-500 px-4 py-2 rounded-2xl border border-emerald-500/20 text-sm font-bold">
             <CheckCircle2 size={16} /> {msg}
           </div>}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">
        <StatCard icon={Music} label="Total Songs" value={stats.totalSongs} color="#8b5cf6" />
        <StatCard icon={Users} label="Total Listeners" value="1,284" color="#3b82f6" />
        <StatCard icon={PlaySquare} label="Total Streams" value="45.2K" color="#ec4899" />
      </div>

      <div className="flex flex-col gap-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Upload Form */}
        <div className="glass p-8 rounded-[40px] border border-white/10">
            <div className="flex items-center gap-3 mb-8">
               <div className="p-2 rounded-xl bg-violet-500/20 text-violet-400">
                 <Upload size={20} />
               </div>
               <h2 className="text-xl font-bold text-white">Upload New Track</h2>
            </div>
            
            <form onSubmit={handleUpload} className="space-y-5">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest ml-1">Song Title</label>
                <input 
                  type="text" 
                  placeholder="Enter track name"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full bg-white/5 border border-white/5 rounded-2xl py-3 px-4 text-sm text-white focus:outline-none focus:border-violet-500/50 transition-all"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest ml-1">Artist</label>
                  <input 
                    type="text" 
                    placeholder="Artist name"
                    value={formData.artist}
                    onChange={(e) => setFormData({...formData, artist: e.target.value})}
                    className="w-full bg-white/5 border border-white/5 rounded-2xl py-3 px-4 text-sm text-white focus:outline-none focus:border-violet-500/50 transition-all"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest ml-1">Genre</label>
                  <input 
                    type="text" 
                    placeholder="Pop, Rock..."
                    value={formData.genre}
                    onChange={(e) => setFormData({...formData, genre: e.target.value})}
                    className="w-full bg-white/5 border border-white/5 rounded-2xl py-3 px-4 text-sm text-white focus:outline-none focus:border-violet-500/50 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest ml-1">Cover Image URL</label>
                <input 
                  type="text" 
                  placeholder="https://..."
                  value={formData.coverImage}
                  onChange={(e) => setFormData({...formData, coverImage: e.target.value})}
                  className="w-full bg-white/5 border border-white/5 rounded-2xl py-3 px-4 text-sm text-white focus:outline-none focus:border-violet-500/50 transition-all"
                />
              </div>

               <div className="space-y-2">
                <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest ml-1">Audio File</label>
                <div className="relative group">
                  <input 
                    type="file" 
                    onChange={(e) => setFile(e.target.files[0])}
                    className="hidden"
                    id="audio-file"
                  />
                  <label 
                    htmlFor="audio-file"
                    className="w-full bg-white/5 border-2 border-dashed border-white/10 rounded-2xl py-8 flex flex-col items-center justify-center cursor-pointer group-hover:bg-white/10 group-hover:border-violet-500/40 transition-all"
                  >
                    <Music className={`mb-2 ${file ? 'text-emerald-400' : 'text-white/20 group-hover:text-violet-400'} transition-colors`} size={28} />
                    <span className="text-xs font-semibold text-white/40 group-hover:text-white transition-colors">
                      {file ? file.name : 'Select MP3 or WAV'}
                    </span>
                  </label>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full py-4 bg-violet-600 text-white font-black rounded-2xl hover:bg-violet-500 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-4 shadow-xl shadow-violet-600/20 disabled:opacity-50"
              >
                {loading ? 'Uploading...' : <><Plus size={20} /> Publish Track</>}
              </button>
            </form>
        </div>

        {/* Artist Form */}
        <div className="glass p-8 rounded-[40px] border border-white/10">
            <div className="flex items-center gap-3 mb-8">
               <div className="p-2 rounded-xl bg-blue-500/20 text-blue-400">
                 <Users size={20} />
               </div>
               <h2 className="text-xl font-bold text-white">Add New Artist</h2>
            </div>
            
            <form onSubmit={handleArtistSubmit} className="space-y-4">
              <input 
                type="text" 
                placeholder="Artist Name"
                value={artistData.name}
                onChange={(e) => setArtistData({...artistData, name: e.target.value})}
                className="w-full bg-white/5 border border-white/5 rounded-2xl py-3 px-4 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-all"
                required
              />
              <input 
                type="text" 
                placeholder="Image URL"
                value={artistData.image}
                onChange={(e) => setArtistData({...artistData, image: e.target.value})}
                className="w-full bg-white/5 border border-white/5 rounded-2xl py-3 px-4 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-all"
              />
              <textarea 
                placeholder="Artist Biography"
                value={artistData.bio}
                onChange={(e) => setArtistData({...artistData, bio: e.target.value})}
                className="w-full bg-white/5 border border-white/5 rounded-2xl py-3 px-4 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-all h-24 resize-none"
              />
              <button 
                type="submit" 
                disabled={loading}
                className="w-full py-4 bg-blue-600 text-white font-black rounded-2xl hover:bg-blue-500 transition-all flex items-center justify-center gap-2 mt-4 disabled:opacity-50"
              >
                {loading ? 'Processing...' : 'Register Artist'}
              </button>
            </form>
        </div>
      </div>

      {/* Songs List */}
      <div className="glass p-8 rounded-[40px] border border-white/10">
              <div className="flex items-center justify-between mb-8">
                 <h2 className="text-xl font-bold text-white">Your Music Library</h2>
                 <div className="flex gap-2">
                   <button className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all">
                     <BarChart3 size={16} />
                   </button>
                 </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em] border-b border-white/5 pb-4">
                      <th className="px-4 py-4">Title</th>
                      <th className="px-4 py-4">Genre</th>
                      <th className="px-4 py-4 text-center">Plays</th>
                      <th className="px-4 py-4 text-center">Likes</th>
                      <th className="px-4 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {songs.map((song) => (
                      <tr key={song._id} className="group hover:bg-white/5 transition-colors">
                        <td className="px-4 py-5">
                           <div className="flex items-center gap-3">
                             <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-violet-400 border border-white/5">
                               <Music size={18} />
                             </div>
                             <div>
                               <p className="text-sm font-bold text-white group-hover:text-violet-400 transition-colors">{song.title}</p>
                               <p className="text-[10px] text-white/30 font-medium uppercase tracking-wider">{song.artist}</p>
                             </div>
                           </div>
                        </td>
                        <td className="px-4 py-5 text-sm font-medium text-white/40">{song.genre || '-'}</td>
                        <td className="px-4 py-5 text-sm font-bold text-white/60 text-center">{song.playCount}</td>
                        <td className="px-4 py-5 text-sm font-bold text-white/60 text-center">{song.likes}</td>
                        <td className="px-4 py-5 text-right">
                          <button 
                            onClick={() => deleteSong(song._id)}
                            className="w-9 h-9 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all transform active:scale-95"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {songs.length === 0 && (
                      <tr>
                        <td colSpan="5" className="px-4 py-12 text-center text-white/20 text-sm font-medium">No tracks published yet</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
  );
};

export default AdminDashboard;
