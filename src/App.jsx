import { useEffect } from "react";
import { usePlayer } from "./context/PlayerContext";
import { songs } from "./data/songs";
import MainLayout from "./layout/MainLayout";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Search from "./pages/Search";
import Home from "./pages/Home";
import Playlist from "./pages/Playlist";


function App() {
  const { setSongList, selectSong } = usePlayer();
  

  useEffect(() => {
    setSongList(songs);
  }, []);

  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/playlist" element={<Playlist />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;
