import React from 'react'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Play, Pause } from 'lucide-react'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import { usePlayer } from '../context/PlayerContext'
import { API_BASE_URL } from '../api'

const DisplayAlbum = () => {
  const { id } = useParams()
  const { token } = useAuth()
  const { currentSong, isPlaying, playSong } = usePlayer()

  const [album, setAlbum] = useState(null)
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchAlbum = async () => {
      setLoading(true)
      setError('')
      try {
        const headers = { Authorization: `Bearer ${token}` }
        const [albumsRes, songsRes] = await Promise.all([
          axios.get(`${API_BASE_URL}/api/albums`, { headers }),
          axios.get(`${API_BASE_URL}/api/songs`, { headers }),
        ])

        const matchedAlbum = (albumsRes.data.albums || []).find((a) => a._id === id)
        if (!matchedAlbum) {
          setError('Album not found')
          return
        }

        setAlbum(matchedAlbum)
        setSongs((songsRes.data.songs || []).filter((s) => s.albumName === matchedAlbum.name))
      } catch (err) {
        setError('Failed to load album')
      } finally {
        setLoading(false)
      }
    }

    fetchAlbum()
  }, [id, token])

  if (loading) {
    return <p className="mt-6 text-gray-300">Loading...</p>
  }

  if (error) {
    return <p className="mt-6 text-red-400">{error}</p>
  }

  const isAlbumPlaying = currentSong?.albumName === album.name && isPlaying

  const handleAlbumPlayClick = () => {
    if (isAlbumPlaying) {
      playSong(currentSong)
    } else if (songs.length > 0) {
      playSong(songs[0], songs)
    }
  }

  return (
    <div className="mt-6">
      <div
        className="relative flex flex-col gap-6 rounded-lg p-6 sm:flex-row sm:items-end"
        style={{ backgroundColor: album.bgColor || '#1f1f1f' }}
      >
        <img
          src={album.imageUrl}
          alt={album.name}
          className="h-48 w-48 flex-shrink-0 rounded-md object-cover shadow-lg"
        />
        <div>
          <p className="text-sm font-medium text-gray-200">Album</p>
          <h1 className="text-4xl font-bold text-white">{album.name}</h1>
          <p className="mt-2 text-gray-200">{album.description}</p>
        </div>

        <button
          onClick={handleAlbumPlayClick}
          disabled={songs.length === 0}
          aria-label={isAlbumPlaying ? 'Pause album' : 'Play album'}
          className="absolute right-6 top-[65%] flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full bg-white text-black shadow-lg transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isAlbumPlaying ? <Pause size={24} /> : <Play size={24} className="ml-0.5" />}
        </button>
      </div>

      <div className="mt-8 space-y-2">
        {songs.length === 0 ? (
          <p className="text-gray-400">No songs in this album yet.</p>
        ) : (
          songs.map((song) => {
            const isActive = currentSong?._id === song._id && isPlaying
            return (
              <div key={song._id} className="flex items-center gap-4 rounded-md p-2 hover:bg-white/5">
                <button
                  onClick={() => playSong(song, songs)}
                  aria-label={isActive ? 'Pause' : 'Play'}
                  className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                >
                  {isActive ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
                </button>
                <img src={song.image} alt={song.name} className="h-12 w-12 rounded object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-white">{song.name}</p>
                </div>
                <span className="text-sm text-gray-400">{song.duration}</span>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}

export default DisplayAlbum
