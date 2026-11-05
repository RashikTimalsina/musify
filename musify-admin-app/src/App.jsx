import React from 'react'
import { Toaster } from 'react-hot-toast'
import { Route, Routes } from 'react-router-dom'
import AuthWrapper from './components/AuthWrapper'
import Navbar from './components/Navbar'
import AlbumManager from './components/AlbumManager'
import SongManager from './components/SongManager'

const AdminDashboard = () => {
  return (
    <div className="flex h-screen w-full flex-col bg-[#121212]">
      <Navbar />
      <div className="flex-1 overflow-auto">
        <Routes>
          <Route path="/" element={<AlbumManager />} />
          <Route path="/songs" element={<SongManager />} />
        </Routes>
      </div>
    </div>
  )
}

function App() {
  return (
    <>
      <Toaster />
      <AuthWrapper>
        <AdminDashboard />
      </AuthWrapper>
    </>
  )
}

export default App
