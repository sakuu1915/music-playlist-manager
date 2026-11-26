
import { Play, Pause, SkipBack, SkipForward, Music2 } from 'lucide-react'
import Button from './Button'
import { formatDuration } from '../utils/formatDuration'

export default function PlayerBar({
  currentSong,
  isPlaying,
  onToggle,
  onNext,
  onPrevious,
}) {
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#333] bg-[#181818] px-4 py-3 md:px-8">
      <div className="mx-auto flex max-w-7xl items-center gap-3">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#303030] text-green-400">
            <Music2 size={22} />
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">
              {currentSong?.title || 'Nothing playing'}
            </p>
            <p className="truncate text-xs text-gray-400">
              {currentSong?.artist || 'Choose a song'}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <button
            onClick={onPrevious}
            disabled={!currentSong}
            aria-label="Previous song"
            className="text-gray-300 hover:text-green-400"
          >
            <SkipBack size={21} />
          </button>

          <Button
            onClick={onToggle}
            disabled={!currentSong}
            className="!rounded-full !p-3"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          </Button>

          <button
            onClick={onNext}
            disabled={!currentSong}
            aria-label="Next song"
            className="text-gray-300 hover:text-green-400"
          >
            <SkipForward size={21} />
          </button>
        </div>

        <span className="hidden w-16 text-right text-xs text-gray-400 sm:block">
          {currentSong ? formatDuration(currentSong.duration) : '--:--'}
        </span>
      </div>
    </footer>
  )
}
