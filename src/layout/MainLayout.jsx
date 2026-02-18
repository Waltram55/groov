import Player from "../components/Player";
import { Link } from "react-router-dom";
import { usePlayer } from "../context/PlayerContext";

function MainLayout({ children }) {
  const { currentSong } = usePlayer();

  return (
    <div
      className="min-h-screen text-[#D1FAE5] flex flex-col transition-all duration-500"
      style={{
        backgroundImage: currentSong
          ? `linear-gradient(rgba(8,28,21,0.85), rgba(8,28,21,0.95)), url(${currentSong.cover})`
          : "",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Contenedor principal */}
      <div className="flex flex-1">
        {/* Sidebar (solo visible en md en adelante) */}
        <aside className="hidden md:flex md:w-64 bg-[#14532D] p-6 flex-col justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-8">
              Gr<span className="text-green-400">oo</span>v
            </h2>
            <p className="text-xs text-green-300 opacity-70 -mt-6 mb-6">
              Feel the vibe.
            </p>

            <nav className="flex flex-col gap-4 text-lg">
              <Link to="/" className="hover:text-[#A7F3D0] transition">
                Home
              </Link>

              <Link to="/search" className="hover:text-[#A7F3D0] transition">
                Search
              </Link>

              <Link to="/playlist" className="hover:text-[#A7F3D0] transition">
                Playlist
              </Link>
            </nav>
          </div>

          <p className="text-sm text-[#A7F3D0]">Proyecto React Practice</p>
        </aside>

        {/* Header móvil */}
        <h2
          className="absolute left-0 top-1/2 -translate-y-1/2 -rotate-90 
               text-5xl font-black tracking-widest text-green-300 opacity-20"
        >
          GROOV
        </h2>

        {/* Contenido principal */}
        <main className="flex-1 p-6 pb-[200px]">{children}</main>
      </div>
      {/* Navbar móvil */}
      {/* Navbar móvil */}
      {/* Zona inferior móvil */}
<div className="md:hidden fixed bottom-0 left-0 w-full z-50">
  
  {/* Navbar */}
  <div className="bg-[#14532D]/95 backdrop-blur-md 
                  flex justify-around py-2 text-sm 
                  border-t border-green-800">
    <Link to="/" className="flex flex-col items-center">
      🏠
      <span>Home</span>
    </Link>

    <Link to="/search" className="flex flex-col items-center">
      🔍
      <span>Search</span>
    </Link>

    <Link to="/playlist" className="flex flex-col items-center">
      🎵
      <span>Playlist</span>
    </Link>
  </div>

  {/* Player */}
  <div className="bg-[#14532D] border-t border-green-800">
    <div className="px-6 py-3">
      <Player />
    </div>

    <div className="px-6 pb-2 text-xs text-[#A7F3D0] opacity-60">
      Waltram MK
    </div>
  </div>
</div>


      {/* Player fijo abajo */}
      <footer className="bg-[#14532D] fixed bottom-0 left-0 w-full z-50 border-t border-green-800">
        <div className="px-6 py-3">
          <Player />
        </div>

        <div className="px-6 pb-2 text-xs text-[#A7F3D0] opacity-60">
          Waltram MK
        </div>
      </footer>
    </div>
  );
}

export default MainLayout;
