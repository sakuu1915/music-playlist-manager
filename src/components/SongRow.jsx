
import { Music, Plus, Trash2, ArrowUp, ArrowDown, Play } from 'lucide-react'
import Button from './Button'
import { formatDuration } from '../utils/formatDuration'

export default function SongRow({
  song,
  onAdd,
  onRemove,
  onPlay,
  onMoveUp,
  onMoveDown,
  isInPlaylist = false,
  index,
  totalSongs,
}) {
  return (
    <div className="group flex min-w-0 items-center gap-3 rounded-xl p-3 transition hover:bg-[#252525]">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-green-500/30 to-purple-500/30 text-green-400">
        <Music size={21} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold">{song.title}</p>
        <p className="truncate text-xs text-gray-400">{song.artist}</p>
      </div>

      <span className="hidden text-xs text-gray-400 sm:block">
        {song.genre}
      </span>

      <span className="hidden text-xs text-gray-400 sm:block">
        {formatDuration(song.duration)}
      </span>

      <div className="flex shrink-0 items-center gap-1">
        {isInPlaylist && (
          <>
            <button
              onClick={onMoveUp}
              disabled={index === 0}
              aria-label="Move song up"
              className="rounded p-1 text-gray-400 hover:text-white"
            >
              <ArrowUp size={16} />
            </button>

            <button
              onClick={onMoveDown}
              disabled={index === totalSongs - 1}
              aria-label="Move song down"
              className="rounded p-1 text-gray-400 hover:text-white"
            >
              <ArrowDown size={16} />
            </button>

            <button
              onClick={onRemove}
              aria-label="Remove song"
              className="rounded p-2 text-red-400 hover:bg-red-400/10"
            >
              <Trash2 size={17} />
            </button>
          </>
        )}

        {!isInPlaylist && (
          <>
            <button
              onClick={onPlay}
              aria-label="Play song"
              className="rounded p-2 text-gray-400 hover:text-green-400"
            >
              <Play size={17} />
            </button>

            <Button onClick={onAdd} className="!px-3 !py-2">
              <Plus size={16} />
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
