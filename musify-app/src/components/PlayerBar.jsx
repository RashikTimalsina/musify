import React from 'react'
import { Play, Pause, SkipBack, SkipForward } from 'lucide-react'
import { usePlayer } from '../context/PlayerContext'

const formatTime = (seconds) => {
  if (!seconds || Number.isNaN(seconds)) return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

const PlayerBar = () => {
  const {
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
  } = usePlayer()

  return (
    <div className="fixed bottom-0 left-0 right-0 z-20 flex h-24 items-center gap-4 border-t border-white/10 bg-[#181818] px-6">
      <audio
        ref={audioRef}
        onEnded={handleEnded}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
      />

      {currentSong ? (
        <>
          <div className="flex w-56 flex-shrink-0 items-center gap-3">
            <img
              src={currentSong.image}
              alt={currentSong.name}
              className="h-12 w-12 flex-shrink-0 rounded object-cover"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-white">{currentSong.name}</p>
              <p className="truncate text-xs text-gray-400">{currentSong.albumName}</p>
            </div>
          </div>

          <div className="flex flex-1 flex-col items-center gap-1.5">
            <div className="flex items-center gap-5">
              <button
                onClick={playPrevious}
                disabled={!hasPrevious}
                aria-label="Previous"
                className="text-gray-300 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
              >
                <SkipBack size={20} fill="currentColor" />
              </button>
              <button
                onClick={() => playSong(currentSong)}
                aria-label={isPlaying ? 'Pause' : 'Play'}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black hover:scale-105"
              >
                {isPlaying ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
              </button>
              <button
                onClick={playNext}
                disabled={!hasNext}
                aria-label="Next"
                className="text-gray-300 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
              >
                <SkipForward size={20} fill="currentColor" />
              </button>
            </div>

            <div className="flex w-full max-w-md items-center gap-2">
              <span className="w-10 text-right text-xs text-gray-400">
                {formatTime(currentTime)}
              </span>
              <input
                type="range"
                min={0}
                max={duration || 0}
                value={currentTime}
                onChange={(e) => seek(Number(e.target.value))}
                className="h-1 flex-1 cursor-pointer accent-white"
              />
              <span className="w-10 text-xs text-gray-400">{formatTime(duration)}</span>
            </div>
          </div>

          <div className="w-56 flex-shrink-0" />
        </>
      ) : (
        <p className="text-sm text-gray-500">No song playing</p>
      )}
    </div>
  )
}

export default PlayerBar
