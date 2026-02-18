import { usePlayer } from "../context/PlayerContext";

const Playlist = () => {
  const { userPlaylist, setSongList } = usePlayer();

  if (userPlaylist.length === 0) {
    return (
      <div className="p-6 text-green-200">
        <h2 className="text-2xl font-bold mb-4">Mi Playlist</h2>
        <p>No has agregado canciones todavía 🎵</p>
      </div>
    );
  }

  const handlePlayPlaylist = () => {
    setSongList(userPlaylist);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-green-200">
        Mi Playlist
      </h2>

      <button
        onClick={handlePlayPlaylist}
        className="mb-6 bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-lg transition"
      >
        ▶ Reproducir mi lista
      </button>

      {userPlaylist.map((song, index) => (
        <div
          key={index}
          className="bg-green-800 p-4 rounded-lg mb-4"
        >
          {song.title} - {song.artist}
        </div>
      ))}
    </div>
  );
};

export default Playlist;
