import { useState } from "react";
import { usePlayer } from "../context/PlayerContext";

function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const { setSongList, selectSong, addToPlaylist } = usePlayer();

  const searchMusic = async () => {
    const res = await fetch(
      `https://itunes.apple.com/search?term=${query}&media=music&limit=10`,
    );
    const data = await res.json();

    const formatted = data.results.map((track) => ({
      title: track.trackName,
      artist: track.artistName,
      album: track.collectionName, // 💿 agregado
      src: track.previewUrl,
      cover: track.artworkUrl100.replace("100x100", "300x300"), // imagen más grande
    }));

    setResults(formatted);
    setSongList(formatted);
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar música..."
          className="flex-1 p-2 rounded bg-[#14532D]"
        />
        <button onClick={searchMusic} className="bg-[#1F7A4C] px-4 rounded">
          Buscar
        </button>
      </div>

      {results.map((song, index) => (
        <div
          key={index}
          className="bg-[#14532D] p-3 rounded hover:bg-[#1F7A4C] flex justify-between items-center"
        >
          <div onClick={() => selectSong(index)} className="cursor-pointer">
            <p className="font-semibold">{song.title}</p>
            <p className="text-sm text-green-200">{song.artist}</p>
          </div>

          <button
            onClick={() => addToPlaylist(song)}
            className="bg-green-600 hover:bg-green-500 text-white px-3 py-1 rounded transition"
          >
            ➕
          </button>
        </div>
      ))}
    </div>
  );
}

export default Search;
