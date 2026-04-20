import { createContext, useContext, useState, useRef, useEffect } from 'react';

const MusicContext = createContext();

export const MusicProvider = ({ children }) => {
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playlist, setPlaylist] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const audioRef = useRef(new Audio());

  const playSong = (song, list = []) => {
    if (song._id === currentSong?._id) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play();
        setIsPlaying(true);
      }
      return;
    }

    if (list.length > 0) {
      setPlaylist(list);
      const index = list.findIndex((s) => s._id === song._id);
      setCurrentIndex(index);
    }
    setCurrentSong(song);
    audioRef.current.src = `http://localhost:5000${song.songFilePath}`;
    audioRef.current.play();
    setIsPlaying(true);
  };

  const nextSong = () => {
    if (playlist.length > 0 && currentIndex < playlist.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      playSong(playlist[nextIndex], playlist);
    }
  };

  const prevSong = () => {
    if (playlist.length > 0 && currentIndex > 0) {
      const prevIndex = currentIndex - 1;
      setCurrentIndex(prevIndex);
      playSong(playlist[prevIndex], playlist);
    }
  };

  useEffect(() => {
    const handleEnd = () => nextSong();
    audioRef.current.addEventListener('ended', handleEnd);
    return () => {
      audioRef.current.removeEventListener('ended', handleEnd);
    };
  }, [currentIndex, playlist]);

  return (
    <MusicContext.Provider value={{ 
      currentSong, isPlaying, playSong, nextSong, prevSong, audioRef, setIsPlaying 
    }}>
      {children}
    </MusicContext.Provider>
  );
};

export const useMusic = () => useContext(MusicContext);
