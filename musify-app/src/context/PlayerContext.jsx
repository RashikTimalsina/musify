import { createContext, useContext, useRef, useState } from 'react'

export const PlayerContext = createContext()

export const usePlayer = () => {
  const context = useContext(PlayerContext)
  if (!context) {
    throw new Error('usePlayer must be used within a PlayerProvider')
  }
  return context
}

export const PlayerProvider = ({ children }) => {
  const audioRef = useRef(null)
  const [currentSong, setCurrentSong] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [queue, setQueue] = useState([])
  const [currentIndex, setCurrentIndex] = useState(-1)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  const loadAndPlay = (song, index, songQueue) => {
    const audio = audioRef.current
    if (!audio) return

    setQueue(songQueue)
    setCurrentIndex(index)
    setCurrentSong(song)
    audio.src = song.file
    audio.play()
    setIsPlaying(true)
  }

  const playSong = (song, songList = [song]) => {
    const isSameSong = currentSong?._id === song._id

    if (isSameSong) {
      const audio = audioRef.current
      if (!audio) return
      if (isPlaying) {
        audio.pause()
        setIsPlaying(false)
      } else {
        audio.play()
        setIsPlaying(true)
      }
      return
    }

    const index = songList.findIndex((s) => s._id === song._id)
    loadAndPlay(song, index === -1 ? 0 : index, songList)
  }

  const playNext = () => {
    if (currentIndex < 0 || currentIndex >= queue.length - 1) return
    const nextIndex = currentIndex + 1
    loadAndPlay(queue[nextIndex], nextIndex, queue)
  }

  const playPrevious = () => {
    if (currentIndex <= 0) return
    const prevIndex = currentIndex - 1
    loadAndPlay(queue[prevIndex], prevIndex, queue)
  }

  const seek = (time) => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = time
    setCurrentTime(time)
  }

  const handleEnded = () => {
    setIsPlaying(false)
  }

  const handleTimeUpdate = (e) => {
    setCurrentTime(e.target.currentTime)
  }

  const handleLoadedMetadata = (e) => {
    setDuration(e.target.duration)
  }

  const hasNext = currentIndex >= 0 && currentIndex < queue.length - 1
  const hasPrevious = currentIndex > 0

  const contextValue = {
    audioRef,
    currentSong,
    isPlaying,
    currentTime,
    duration,
    hasNext,
    hasPrevious,
    playSong,
    playNext,
    playPrevious,
    seek,
    handleEnded,
    handleTimeUpdate,
    handleLoadedMetadata,
  }

  return (
    <PlayerContext.Provider value={contextValue}>{children}</PlayerContext.Provider>
  )
}
