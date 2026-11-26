
import { ListMusic, MoreVertical } from 'lucide-react'

export default function PlaylistCard({
  playlist,
  songCount,
  totalDuration,
  onOpen,
  onRename,
  onDelete,
}) {
  return (
    <div className="rounded-2xl border border-[#333] bg-[#202020] p-5 transition hover:border-green-500/50">
      <div className="mb-5 flex items-start justify-between">
        <div className="rounded-xl bg-green-500/15 p-3 text-green-400">
          <ListMusic size={27} />
        </div>

        <div className="flex gap-2">
          <button
            onClick={onRename}
            className="text-xs text-gray-400 hover:text-white"
          >
            Rename
          </button>

          <button
            onClick={onDelete}
            aria-label="Delete playlist"
            className="text-gray-400 hover:text-red-400"
          >
            <MoreVertical size={19} />
          </button>
        </div>
      </div>

      <button onClick={onOpen} className="w-full text-left">
        <h3 className="truncate text-lg font-bold">{playlist.name}</h3>

        <p className="mt-2 text-sm text-gray-400">
          {songCount} songs · {totalDuration}
        </p>

        <span className="mt-4 inline-block text-sm font-medium text-green-400">
          Open playlist →
        </span>
      </button>
    </div>
  )
}
