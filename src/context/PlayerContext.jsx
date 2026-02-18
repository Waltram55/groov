import { createContext, useContext, useRef, useState, useEffect } from "react";

const PlayerContext = createContext();

export const PlayerProvider = ({ children }) => {
  const audioRef = useRef(new Audio());

  const [songs, setSongs] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  const [userPlaylist, setUserPlaylist] = useState([]);

  const [isShuffle, setIsShuffle] = useState(false);
  const [isLoop, setIsLoop] = useState(false);

  const currentSong = songs[currentIndex];

  /* =========================
     CAMBIO DE CANCIÓN
  ========================== */
  useEffect(() => {
    if (!currentSong) return;

    const audio = audioRef.current;

    audio.src = currentSong.src;
    audio.load();

    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));

  }, [currentIndex, songs]);

  /* =========================
     PROGRESO
  ========================== */
  useEffect(() => {
    const audio = audioRef.current;

    const updateProgress = () => {
      setProgress(audio.currentTime);
      setDuration(audio.duration || 0);
    };

    audio.addEventListener("timeupdate", updateProgress);

    return () => {
      audio.removeEventListener("timeupdate", updateProgress);
    };
  }, []);

  /* =========================
     CUANDO TERMINA
  ========================== */
  useEffect(() => {
    const audio = audioRef.current;

    const handleEnded = () => {
      if (isLoop) {
        audio.currentTime = 0;
        audio.play();
      } else {
        handleNext();
      }
    };

    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("ended", handleEnded);
    };
  }, [isLoop, isShuffle, songs]);

  /* =========================
     CONTROLES
  ========================== */
  const playPause = () => {
    if (!currentSong) return;

    const audio = audioRef.current;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play();
      setIsPlaying(true);
    }
  };

  const handleNext = () => {
    if (songs.length === 0) return;

    if (isShuffle) {
      const randomIndex = Math.floor(Math.random() * songs.length);
      setCurrentIndex(randomIndex);
    } else {
      setCurrentIndex((prev) => (prev + 1) % songs.length);
    }
  };

  const handlePrev = () => {
    if (songs.length === 0) return;

    setCurrentIndex((prev) =>
      prev === 0 ? songs.length - 1 : prev - 1
    );
  };

  const selectSong = (index) => {
    setCurrentIndex(index);
  };

  const setSongList = (list) => {
    setSongs(list);
    setCurrentIndex(0);
  };

  const addToPlaylist = (song) => {
    setUserPlaylist((prev) => {
      if (prev.find((s) => s.src === song.src)) return prev;
      return [...prev, song];
    });
  };

  return (
    <PlayerContext.Provider
      value={{
        songs,
        currentSong,
        currentIndex,
        userPlaylist,
        addToPlaylist,
        isPlaying,
        progress,
        duration,
        playPause,
        handleNext,
        handlePrev,
        selectSong,
        setSongList,
        audioRef,
        isShuffle,
        setIsShuffle,
        isLoop,
        setIsLoop,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
};

export const usePlayer = () => useContext(PlayerContext);
