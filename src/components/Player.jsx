import { usePlayer } from "../context/PlayerContext";
import { FaPlay, FaPause } from "react-icons/fa";
import { FaForward, FaBackward } from "react-icons/fa";

function Player() {
  const {
    currentSong,
    isPlaying,
    progress,
    duration,
    playPause,
    handleNext,
    handlePrev,
    audioRef,
    isShuffle,
    setIsShuffle,
    isLoop,
    setIsLoop,
  } = usePlayer();

  if (!currentSong) return <div>Selecciona una canción 🎵</div>;

  const handleSeek = (e) => {
    const value = e.target.value;
    audioRef.current.currentTime = value;
  };

  const formatTime = (time) => {
    if (!time) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60)
      .toString()
      .padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  const handleVolume = (e) => {
    const value = e.target.value;
    audioRef.current.volume = value;
  };

  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
      {/* Info */}
      <div className="flex items-center gap-4">
        <img
          src={currentSong.cover}
          alt={currentSong.title}
          className={`w-14 h-14 rounded-lg ${
            isPlaying ? "animate-spin-slow" : ""
          }`}
        />

        <div>
          <p className="font-semibold">{currentSong.title}</p>
          <p className="text-sm text-[#A7F3D0]">{currentSong.artist}</p>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-2">
        <span className="text-xs">🔊</span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          defaultValue="1"
          onChange={handleVolume}
          className="w-24 accent-green-400"
        />
      </div>

      {/* Controles */}
      <div className="flex flex-col items-center w-full md:w-1/3">
        <div className="flex gap-6 text-xl justify-center w-full">
          <div className="flex gap-8 text-white text-xl items-center">
            <button
              onClick={handlePrev}
              className="hover:scale-125 transition-transform duration-200 active:scale-95"
            >
              <FaBackward />
            </button>

            <button
              onClick={playPause}
              className="hover:scale-125 transition-transform duration-200 text-2xl"
            >
              {isPlaying ? <FaPause /> : <FaPlay />}
            </button>

            <button
              onClick={handleNext}
              className="hover:scale-125 transition-transform duration-200"
            >
              <FaForward />
            </button>
            <button
              onClick={() => setIsShuffle((prev) => !prev)}
              className={isShuffle ? "text-green-400" : ""}
            >
              🔀
            </button>

            <button
              onClick={() => setIsLoop((prev) => !prev)}
              className={isLoop ? "text-green-400" : ""}
            >
              🔁
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full mt-2 md:w-full">
          <span className="text-xs">{formatTime(progress)}</span>
          <input
            type="range"
            min="0"
            max={duration}
            value={progress}
            onChange={handleSeek}
            className="w-full accent-green-500"
          />
          <span className="text-xs">{formatTime(duration)}</span>
        </div>
      </div>
    </div>
  );
}

export default Player;
