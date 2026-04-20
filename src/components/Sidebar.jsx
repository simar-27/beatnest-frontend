import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Search, Library, Heart, Bookmark, LayoutDashboard, PlusCircle, Mic2 } from 'lucide-react';
import { useAuth } from '../services/authContext';

const Sidebar = () => {
  const { user } = useAuth();

  const links = [
    { title: 'Home', path: '/', icon: Home },
    { title: 'Search', path: '/search', icon: Search },
    { title: 'Liked Songs', path: '/liked', icon: Heart },
    { title: 'Saved Songs', path: '/saved', icon: Bookmark },
    { title: 'Artists', path: '/artists', icon: Mic2 },
  ];

  const adminLinks = [
    { title: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { title: 'Add Song', path: '/admin', icon: PlusCircle },
  ];

  return (
    <div className="w-64 h-full glass border-r border-white/10 flex flex-col p-4">
      <div className="mb-10 px-2 mt-4">
        <h1 className="text-2xl font-bold gradient-text tracking-tight flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center text-white text-xs">BN</div>
          BEATNEST
        </h1>
      </div>

      <nav className="flex-1 space-y-6">
        <div>
          <h2 className="text-xs font-semibold text-white/40 uppercase tracking-widest px-2 mb-4">Menu</h2>
          <div className="space-y-1">
            {links.map((link) => (
              <NavLink 
                key={link.title} 
                to={link.path}
                className={({ isActive }) => 
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-300 ${
                    isActive 
                      ? 'bg-violet-500/10 text-violet-400 font-medium' 
                      : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`
                }
              >
                <link.icon size={20} />
                {link.title}
              </NavLink>
            ))}
          </div>
        </div>

        {user?.role === 'admin' && (
          <div>
            <h2 className="text-xs font-semibold text-white/40 uppercase tracking-widest px-2 mb-4">Admin</h2>
            <div className="space-y-1">
              {adminLinks.map((link) => (
                <NavLink 
                  key={link.title} 
                  to={link.path}
                  className={({ isActive }) => 
                    `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-300 ${
                      isActive 
                        ? 'bg-blue-500/10 text-blue-400 font-medium' 
                        : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`
                  }
                >
                  <link.icon size={20} />
                  {link.title}
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </nav>
      
      <div className="mt-auto px-2 pb-6">
        <div className="p-4 rounded-2xl bg-gradient-to-br from-violet-600/20 to-blue-600/20 border border-white/5 relative overflow-hidden group hover:border-violet-500/30 transition-all duration-500">
          <div className="absolute -top-12 -right-12 w-24 h-24 bg-violet-500/10 blur-3xl group-hover:bg-violet-500/20 transition-all duration-500"></div>
          <p className="text-sm font-medium text-white/90">Upgrade to Pro</p>
          <p className="text-xs text-white/40 mb-3 mt-1">Get unlimited access to high quality music.</p>
          <button className="text-xs px-3 py-1.5 bg-white text-black font-semibold rounded-lg hover:scale-105 active:scale-95 transition-all">Go Premium</button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
