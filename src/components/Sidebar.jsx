
import { Headphones, Library, ListMusic, Plus } from 'lucide-react'

export default function Sidebar({
  activePage,
  onNavigate,
  playlists,
  onCreate,
}) {
  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-[#303030] bg-[#181818] p-5 md:min-h-screen md:w-64 md:border-b-0 md:border-r">
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-xl bg-green-500 p-2 text-black">
          <Headphones size={24} />
        </div>
        <h1 className="text-xl font-bold">
          Melody<span className="text-green-500">Box</span>
        </h1>
      </div>

      <nav className="flex gap-2 md:flex-col">
        <button
          onClick={() => onNavigate('library')}
          className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm ${
            activePage === 'library'
              ? 'bg-[#303030] text-green-400'
              : 'text-gray-400 hover:bg-[#252525]'
          }`}
        >
          <Library size={19} />
          Music Library
        </button>

        <button
          onClick={() => onNavigate('playlists')}
          className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm ${
            activePage === 'playlists'
              ? 'bg-[#303030] text-green-400'
              : 'text-gray-400 hover:bg-[#252525]'
          }`}
        >
          <ListMusic size={19} />
          My Playlists
        </button>
      </nav>

      <div className="mt-7 hidden md:block">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500">
            Your Playlists
          </h3>

          <button
            onClick={onCreate}
            aria-label="Create playlist"
            className="text-gray-400 hover:text-green-400"
          >
            <Plus size={19} />
          </button>
        </div>

        <div className="space-y-1">
          {playlists.map((playlist) => (
            <button
              key={playlist.id}
              onClick={() => onNavigate('playlist', playlist.id)}
              className="block w-full truncate rounded-lg px-3 py-2 text-left text-sm text-gray-400 hover:bg-[#292929] hover:text-white"
            >
              {playlist.name}
            </button>
          ))}
        </div>
      </div>
    </aside>
  )
}
