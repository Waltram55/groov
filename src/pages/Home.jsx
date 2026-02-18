import { usePlayer } from "../context/PlayerContext";

const Home = () => {
  const { songs, selectSong, addToPlaylist } = usePlayer();

  return (
    <div className="p-6">
      {songs.map((song, index) => (
        <div
          key={index}
          className="bg-green-800 p-4 rounded-lg flex justify-between items-center mb-4"
        >
          <div
            onClick={() => selectSong(index)}
            className="cursor-pointer"
          >
            {song.title} - {song.artist}
          </div>

          <button
            onClick={() => addToPlaylist(song)}
            className="bg-green-600 hover:bg-green-500 text-white px-3 py-1 rounded-md transition"
          >
            ➕
          </button>
        </div>
      ))}
    </div>
  );
};

export default Home;
