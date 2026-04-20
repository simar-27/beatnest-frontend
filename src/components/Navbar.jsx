import React, { useState } from 'react';
import { Search, Bell, User, LogOut, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAuth } from '../services/authContext';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ onSearch }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  
  const notifications = [
    { id: 1, title: 'New Punjabi Hits', desc: 'Sidhu Moosewala & more added!', time: '2m' },
    { id: 2, title: 'Welcome to Beatnest', desc: 'Explore millions of tracks.', time: '1h' },
    { id: 3, title: 'Song liked!', desc: 'You loved soundHelix track 1.', time: '5h' }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearch && searchValue.trim()) {
      onSearch(searchValue.trim());
    }
  };

  return (
    <div className="h-20 flex items-center justify-between px-8 bg-transparent z-10 sticky top-0 bg-zinc-950/20 backdrop-blur-md">
      <div className="flex items-center gap-6 flex-1">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => navigate(-1)}
            className="w-8 h-8 rounded-full bg-black/40 flex items-center justify-center text-white/60 hover:text-white transition-colors hover:bg-black/60"
          >
            <ChevronLeft size={20} />
          </button>
          <button 
             onClick={() => navigate(1)}
            className="w-8 h-8 rounded-full bg-black/40 flex items-center justify-center text-white/60 hover:text-white transition-colors hover:bg-black/60"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <form onSubmit={handleSearch} className="relative w-full max-w-md group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-violet-500 transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search for songs, artists, or albums..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="w-full bg-white/5 border border-white/5 rounded-full py-2.5 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-violet-500/50 focus:bg-white/10 transition-all duration-300"
          />
        </form>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative group">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className={`relative text-white/40 hover:text-white transition-colors p-2 rounded-full hover:bg-white/5 ${showNotifications ? 'bg-white/5 text-white' : ''}`}
          >
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-violet-500 rounded-full border-2 border-zinc-950"></span>
          </button>
          
          {showNotifications && (
            <div className="absolute right-0 top-12 w-80 glass border border-white/10 rounded-[32px] p-6 shadow-2xl z-50 animate-in fade-in slide-in-from-top-4 duration-300">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center justify-between">
                Notifications
                <span className="text-[10px] bg-violet-500 px-2 py-0.5 rounded-full uppercase tracking-tighter">New</span>
              </h3>
              <div className="space-y-4">
                {notifications.map(n => (
                  <div key={n.id} className="group/n flex gap-3 p-2 rounded-2xl hover:bg-white/5 transition-all cursor-pointer">
                    <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-400 group-hover/n:scale-110 transition-transform">
                      <Bell size={18} />
                    </div>
                    <div>
                      <div className="flex justify-between items-center gap-2">
                        <p className="text-sm font-bold text-white/90">{n.title}</p>
                        <span className="text-[10px] text-white/20">{n.time} ago</span>
                      </div>
                      <p className="text-xs text-white/40 line-clamp-1">{n.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {user ? (
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end mr-1">
              <span className="text-sm font-semibold text-white/90">{user?.name || 'User'}</span>
              <span className="text-[10px] text-white/30 truncate max-w-[80px]">{user?.role || 'user'}</span>
            </div>
            <div className="group relative">
              <button className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center text-white font-bold shadow-lg shadow-violet-500/10 active:scale-95 transition-all">
                {user?.name?.[0].toUpperCase() || 'U'}
              </button>
              <div className="absolute right-0 top-12 w-48 glass border border-white/10 rounded-2xl p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50">
                <button onClick={() => navigate('/profile')} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-xl transition-all">
                  <User size={16} /> Profile
                </button>
                <div className="h-px bg-white/5 my-1 mx-2"></div>
                <button onClick={logout} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-all">
                  <LogOut size={16} /> Log Out
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/login')} className="px-6 py-2.5 text-sm font-semibold text-white hover:text-violet-400 transition-colors">Log In</button>
            <button onClick={() => navigate('/register')} className="px-6 py-2.5 text-sm font-semibold text-black bg-white rounded-full hover:scale-105 active:scale-95 transition-all">Sign Up</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
