import React from 'react'
import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Play, Pause } from 'lucide-react'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import { usePlayer } from '../context/PlayerContext'
import { API_BASE_URL } from '../api'

const DisplayHome = () => {
  const { token } = useAuth()
  const { currentSong, isPlaying, playSong } = usePlayer()
  const [searchParams] = useSearchParams()
  const query = (searchParams.get('q') || '').trim().toLowerCase()
  const hasQuery = query.length > 0

  const [albums, setAlbums] = useState([])
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      setError('')
      try {
        const headers = { Authorization: `Bearer ${token}` }
        const [albumsRes, songsRes] = await Promise.all([
          axios.get(`${API_BASE_URL}/api/albums`, { headers }),
          axios.get(`${API_BASE_URL}/api/songs`, { headers }),
        ])
        setAlbums(albumsRes.data.albums || [])
        setSongs(songsRes.data.songs || [])
      } catch (err) {
        setError('Failed to load albums and songs')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [token])

  if (loading) {
    return <p className="mt-6 text-gray-300">Loading...</p>
  }

  if (error) {
    return <p className="mt-6 text-red-400">{error}</p>
  }

  const displayedAlbums = hasQuery
    ? albums.filter((album) => album.name.toLowerCase().includes(query))
    : albums

  const displayedSongs = hasQuery
    ? songs.filter((song) => song.name.toLowerCase().includes(query))
    : songs

  if (hasQuery && displayedAlbums.length === 0 && displayedSongs.length === 0) {
    return <p className="mt-6 text-gray-400">No results found for "{searchParams.get('q')}".</p>
  }

  return (
    <div className="mt-6 space-y-10">
      {hasQuery && (
        <p className="text-gray-400">Results for "{searchParams.get('q')}"</p>
      )}

      <section>
        <h2 className="mb-4 text-2xl font-bold text-white">Albums</h2>
        {displayedAlbums.length === 0 ? (
          <p className="text-gray-400">{hasQuery ? 'No matching albums.' : 'No albums yet.'}</p>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {displayedAlbums.map((album) => {
              const albumSongs = songs.filter((s) => s.albumName === album.name)
              const isAlbumPlaying = currentSong?.albumName === album.name && isPlaying

              const handleAlbumPlayClick = (e) => {
                e.preventDefault()
                e.stopPropagation()
                if (isAlbumPlaying) {
                  playSong(currentSong)
                } else if (albumSongs.length > 0) {
                  playSong(albumSongs[0], albumSongs)
                }
              }

              return (
                <Link
                  to={`/album/${album._id}`}
                  key={album._id}
                  className="group relative rounded-lg p-3 transition hover:brightness-110"
                  style={{ backgroundColor: album.bgColor || '#1f1f1f' }}
                >
                  <div className="relative mb-3">
                    <img
                      src={album.imageUrl}
                      alt={album.name}
                      className="aspect-square w-full rounded-md object-cover"
                    />
                    <button
                      onClick={handleAlbumPlayClick}
                      aria-label={isAlbumPlaying ? 'Pause album' : 'Play album'}
                      className="absolute bottom-2 right-2 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black opacity-0 shadow-lg transition hover:scale-105 group-hover:opacity-100"
                    >
                      {isAlbumPlaying ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
                    </button>
                  </div>
                  <p className="truncate font-semibold text-white">{album.name}</p>
                  <p className="truncate text-sm text-gray-200">{album.description}</p>
                </Link>
              )
            })}
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold text-white">Songs</h2>
        {displayedSongs.length === 0 ? (
          <p className="text-gray-400">{hasQuery ? 'No matching songs.' : 'No songs yet.'}</p>
        ) : (
          <div className="space-y-2">
            {displayedSongs.map((song) => {
              const isActive = currentSong?._id === song._id && isPlaying
              return (
                <div
                  key={song._id}
                  className="flex items-center gap-4 rounded-md p-2 hover:bg-white/5"
                >
                  <button
                    onClick={() => playSong(song, displayedSongs)}
                    aria-label={isActive ? 'Pause' : 'Play'}
                    className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                  >
                    {isActive ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
                  </button>
                  <img src={song.image} alt={song.name} className="h-12 w-12 rounded object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-white">{song.name}</p>
                    <p className="truncate text-sm text-gray-400">{song.albumName}</p>
                  </div>
                  <span className="text-sm text-gray-400">{song.duration}</span>
                </div>
              )
            })}
          </div>
        )}
      </section>
    </div>
  )
}

export default DisplayHome
