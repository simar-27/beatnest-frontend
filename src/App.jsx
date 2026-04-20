import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import MusicPlayer from './components/MusicPlayer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import LikedSongs from './pages/LikedSongs';
import SavedSongs from './pages/SavedSongs';
import SearchResults from './pages/SearchResults';
import Artists from './pages/Artists';
import ArtistPage from './pages/ArtistPage';
import { MusicProvider } from './services/musicContext';
import { useAuth } from './services/authContext';
import { useNavigate } from 'react-router-dom';

const App = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const hideLayout = ['/login', '/register'].includes(location.pathname);

  return (
    <MusicProvider>
      <div className="flex h-screen bg-[#09090b] text-white relative overflow-hidden font-inter">
        {/* Abstract Background Blobs */}
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-violet-600/10 blur-[120px] rounded-full -z-10 animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full -z-10 animate-pulse" style={{ animationDelay: '2s' }}></div>

        {!hideLayout && <Sidebar />}
        
        <main className={`flex-1 overflow-y-auto custom-scrollbar flex flex-col ${!hideLayout ? 'pb-32' : ''}`}>
          {!hideLayout && <Navbar onSearch={(q) => navigate(`/search?q=${q}`)} />}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/liked" element={<LikedSongs />} />
            <Route path="/saved" element={<SavedSongs />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/artists" element={<Artists />} />
            <Route path="/artists/:name" element={<ArtistPage />} />
          </Routes>
        </main>

        {!hideLayout && <MusicPlayer />}
      </div>
    </MusicProvider>
  );
};

export default App;
