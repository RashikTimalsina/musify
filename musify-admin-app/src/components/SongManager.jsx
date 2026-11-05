import React from 'react'
import { useEffect, useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'
import { API_BASE_URL } from '../api'

const SongManager = () => {
  const { token } = useAuth()

  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [albums, setAlbums] = useState([])

  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [albumName, setAlbumName] = useState('')
  const [audioFile, setAudioFile] = useState(null)
  const [imageFile, setImageFile] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const fetchSongs = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await axios.get(`${API_BASE_URL}/api/songs`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      setSongs(response.data.songs || [])
    } catch (err) {
      setError('Failed to load songs')
    } finally {
      setLoading(false)
    }
  }

  const fetchAlbumOptions = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/albums`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      setAlbums(response.data.albums || [])
    } catch (err) {
      // Non-fatal: the album dropdown just stays empty
    }
  }

  useEffect(() => {
    fetchSongs()
    fetchAlbumOptions()
  }, [token])

  const handleAddSong = async (e) => {
    e.preventDefault()

    if (!name || !albumName || !audioFile || !imageFile) {
      toast.error('Please fill in the name, album, audio file, and image')
      return
    }

    setSubmitting(true)
    try {
      const formData = new FormData()
      formData.append('request', JSON.stringify({ name, description, album: albumName }))
      formData.append('audio', audioFile)
      formData.append('image', imageFile)

      await axios.post(`${API_BASE_URL}/api/songs`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      })

      toast.success('Song added')
      setName('')
      setDescription('')
      setAlbumName('')
      setAudioFile(null)
      setImageFile(null)
      e.target.reset()
      fetchSongs()
    } catch (err) {
      const data = err.response?.data
      toast.error((typeof data === 'string' ? data : data?.message) || 'Failed to add song')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_BASE_URL}/api/songs/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      toast.success('Song removed')
      fetchSongs()
    } catch (err) {
      toast.error('Failed to remove song')
    }
  }

  return (
    <div className="mx-auto max-w-4xl p-8 text-white">
      <h2 className="mb-6 text-2xl font-bold">Add Song</h2>

      <form
        onSubmit={handleAddSong}
        className="mb-10 space-y-4 rounded-2xl border border-gray-700 bg-gray-900/80 p-6"
      >
        <div>
          <label className="block text-sm font-medium text-gray-200">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 block w-full rounded-lg border border-gray-600 bg-gray-800 px-3 py-2 text-white focus:border-green-500 focus:outline-none focus:ring-green-500"
            placeholder="Song name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-200">Description</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mt-1 block w-full rounded-lg border border-gray-600 bg-gray-800 px-3 py-2 text-white focus:border-green-500 focus:outline-none focus:ring-green-500"
            placeholder="Short description"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-200">Album</label>
          {albums.length === 0 ? (
            <p className="mt-1 text-sm text-yellow-400">
              No albums yet — add an album first before creating songs.
            </p>
          ) : (
            <select
              value={albumName}
              onChange={(e) => setAlbumName(e.target.value)}
              className="mt-1 block w-full rounded-lg border border-gray-600 bg-gray-800 px-3 py-2 text-white focus:border-green-500 focus:outline-none focus:ring-green-500"
            >
              <option value="">Select an album</option>
              {albums.map((album) => (
                <option key={album._id} value={album.name}>
                  {album.name}
                </option>
              ))}
            </select>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-200">Audio File</label>
          <input
            type="file"
            accept="audio/*"
            onChange={(e) => setAudioFile(e.target.files[0] || null)}
            className="mt-1 block w-full text-sm text-gray-300 file:mr-4 file:rounded-md file:border-0 file:bg-green-600 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-green-700"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-200">Cover Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImageFile(e.target.files[0] || null)}
            className="mt-1 block w-full text-sm text-gray-300 file:mr-4 file:rounded-md file:border-0 file:bg-green-600 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-green-700"
          />
        </div>

        <button
          type="submit"
          disabled={submitting || albums.length === 0}
          className="rounded-md bg-green-600 px-6 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? 'Adding...' : 'Add Song'}
        </button>
      </form>

      <h2 className="mb-4 text-2xl font-bold">Existing Songs</h2>

      {loading ? (
        <p className="text-gray-300">Loading...</p>
      ) : error ? (
        <p className="text-red-400">{error}</p>
      ) : songs.length === 0 ? (
        <p className="text-gray-400">No songs yet.</p>
      ) : (
        <div className="space-y-2">
          {songs.map((song) => (
            <div
              key={song._id}
              className="flex items-center gap-4 rounded-md p-2 hover:bg-white/5"
            >
              <img src={song.image} alt={song.name} className="h-12 w-12 rounded object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-white">{song.name}</p>
                <p className="truncate text-sm text-gray-400">{song.albumName}</p>
              </div>
              <span className="text-sm text-gray-400">{song.duration}</span>
              <button
                onClick={() => handleDelete(song._id)}
                className="rounded-md bg-red-600/90 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default SongManager
