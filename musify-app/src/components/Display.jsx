import React from "react";
import DisplayHome from "./DisplayHome";
import { Route, Routes } from "react-router-dom";
import DisplayAlbum from "./DisplayAlbum";
import Navbar from "./Navbar";
import PlayerBar from "./PlayerBar";

const Display = () => {
  return (
    <div className="w-full h-screen flex flex-col bg-[#121212]">
      {/* Navbar */}
      <div className="sticky top-0 z-10 bg-[#121212]/95 backdrop-blur-sm border-b border-white/20">
        <Navbar />
      </div>
      {/* Scrollable content */}
      <div className="flex-1 px-6 pb-32 overflow-auto">
        <Routes>
          <Route path="/" element={<DisplayHome />} />
          <Route path="/album/:id" element={<DisplayAlbum />} />
        </Routes>
      </div>
      <PlayerBar />
    </div>
  );
};

export default Display;
