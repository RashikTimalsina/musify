import React from 'react'
import { useEffect, useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'
import { API_BASE_URL } from '../api'

const AlbumManager = () => {
  const { token } = useAuth()

  const [albums, setAlbums] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [bgColor, setBgColor] = useState('#1db954')
  const [imageFile, setImageFile] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const fetchAlbums = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await axios.get(`${API_BASE_URL}/api/albums`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      setAlbums(response.data.albums || [])
    } catch (err) {
      setError('Failed to load albums')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAlbums()
  }, [token])

  const handleAddAlbum = async (e) => {
    e.preventDefault()

    if (!name || !imageFile) {
      toast.error('Please provide an album name and a cover image')
      return
    }

    setSubmitting(true)
    try {
      const formData = new FormData()
      formData.append('request', JSON.stringify({ name, description, bgColor }))
      formData.append('file', imageFile)

      await axios.post(`${API_BASE_URL}/api/albums`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      })

      toast.success('Album added')
      setName('')
      setDescription('')
      setBgColor('#1db954')
      setImageFile(null)
      e.target.reset()
      fetchAlbums()
    } catch (err) {
      const data = err.response?.data
      toast.error((typeof data === 'string' ? data : data?.message) || 'Failed to add album')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_BASE_URL}/api/albums/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      toast.success('Album removed')
      fetchAlbums()
    } catch (err) {
      toast.error('Failed to remove album')
    }
  }

  return (
    <div className="mx-auto max-w-4xl p-8 text-white">
      <h2 className="mb-6 text-2xl font-bold">Add Album</h2>

      <form
        onSubmit={handleAddAlbum}
        className="mb-10 space-y-4 rounded-2xl border border-gray-700 bg-gray-900/80 p-6"
      >
        <div>
          <label className="block text-sm font-medium text-gray-200">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 block w-full rounded-lg border border-gray-600 bg-gray-800 px-3 py-2 text-white focus:border-green-500 focus:outline-none focus:ring-green-500"
            placeholder="Album name"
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

        <div className="flex items-center gap-4">
          <label className="text-sm font-medium text-gray-200">Background Color</label>
          <input
            type="color"
            value={bgColor}
            onChange={(e) => setBgColor(e.target.value)}
            className="h-10 w-16 cursor-pointer rounded border border-gray-600 bg-gray-800"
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
          disabled={submitting}
          className="rounded-md bg-green-600 px-6 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? 'Adding...' : 'Add Album'}
        </button>
      </form>

      <h2 className="mb-4 text-2xl font-bold">Existing Albums</h2>

      {loading ? (
        <p className="text-gray-300">Loading...</p>
      ) : error ? (
        <p className="text-red-400">{error}</p>
      ) : albums.length === 0 ? (
        <p className="text-gray-400">No albums yet.</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {albums.map((album) => (
            <div
              key={album._id}
              className="rounded-lg p-3"
              style={{ backgroundColor: album.bgColor || '#1f1f1f' }}
            >
              <img
                src={album.imageUrl}
                alt={album.name}
                className="mb-3 aspect-square w-full rounded-md object-cover"
              />
              <p className="truncate font-semibold text-white">{album.name}</p>
              <p className="truncate text-sm text-gray-200">{album.description}</p>
              <button
                onClick={() => handleDelete(album._id)}
                className="mt-3 w-full rounded-md bg-red-600/90 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-600"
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

export default AlbumManager
