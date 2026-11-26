
import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import {
  Search,
  Plus,
  Music,
  Pencil,
  Trash2,
  ArrowLeft,
  ListMusic,
} from 'lucide-react'

import Button from './components/Button'
import Input from './components/Input'
import Modal from './components/Modal'
import Sidebar from './components/Sidebar'
import SongRow from './components/SongRow'
import PlaylistCard from './components/PlaylistCard'
import PlayerBar from './components/PlayerBar'

import usePlaylists from './hooks/usePlaylists'
import { formatTotalDuration } from './utils/formatDuration'

function App() {
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [activePage, setActivePage] = useState('library')
  const [selectedPlaylistId, setSelectedPlaylistId] = useState(null)

  const [search, setSearch] = useState('')
  const [genre, setGenre] = useState('All')

  const [modalMode, setModalMode] = useState(null)
  const [playlistName, setPlaylistName] = useState('')
  const [targetPlaylistId, setTargetPlaylistId] = useState(null)

  const [currentSong, setCurrentSong] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [queue, setQueue] = useState([])

  const {
    playlists,
    createPlaylist,
    renamePlaylist,
    deletePlaylist,
    addSong,
    removeSong,
    reorderSong,
  } = usePlaylists()

  // Fetch songs from public/songs.json
  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const response = await axios.get('/songs.json')
        setSongs(response.data)
      } catch {
        setError('Unable to load songs. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchSongs()
  }, [])

  const selectedPlaylist = playlists.find(
    (playlist) => playlist.id === selectedPlaylistId
  )

  const filteredSongs = useMemo(() => {
    return songs.filter((song) => {
      const searchMatch =
        song.title.toLowerCase().includes(search.toLowerCase()) ||
        song.artist.toLowerCase().includes(search.toLowerCase())

      const genreMatch = genre === 'All' || song.genre === genre

      return searchMatch && genreMatch
    })
  }, [songs, search, genre])

  const genres = ['All', ...new Set(songs.map((song) => song.genre))]

  const getPlaylistSongs = (playlist) => {
    if (!playlist) return []

    return playlist.songIds
      .map((id) => songs.find((song) => song.id === id))
      .filter(Boolean)
  }

  const getTotalDuration = (playlist) => {
    const total = getPlaylistSongs(playlist).reduce(
      (sum, song) => sum + song.duration,
      0
    )

    return formatTotalDuration(total)
  }

  const navigate = (page, playlistId = null) => {
    setActivePage(page)

    if (playlistId) {
      setSelectedPlaylistId(playlistId)
    }
  }

  const openCreateModal = () => {
    setPlaylistName('')
    setModalMode('create')
  }

  const openRenameModal = (playlist) => {
    setPlaylistName(playlist.name)
    setTargetPlaylistId(playlist.id)
    setModalMode('rename')
  }

  const openDeleteModal = (playlist) => {
    setTargetPlaylistId(playlist.id)
    setModalMode('delete')
  }

  const closeModal = () => {
    setModalMode(null)
    setPlaylistName('')
    setTargetPlaylistId(null)
  }

  const handleModalSubmit = (e) => {
    e.preventDefault()

    let result

    if (modalMode === 'create') {
      result = createPlaylist(playlistName)

      if (result.success) {
        setSelectedPlaylistId(result.playlist.id)
        setActivePage('playlist')
      }
    }

    if (modalMode === 'rename') {
      result = renamePlaylist(targetPlaylistId, playlistName)
    }

    if (result && !result.success) {
      alert(result.message)
      return
    }

    closeModal()
  }

  const handleDelete = () => {
    deletePlaylist(targetPlaylistId)

    if (selectedPlaylistId === targetPlaylistId) {
      setSelectedPlaylistId(null)
      setActivePage('playlists')
    }

    closeModal()
  }

  const handleAddSong = (song) => {
    if (!selectedPlaylistId) {
      alert('Please select or create a playlist first.')
      return
    }

    const result = addSong(selectedPlaylistId, song.id)

    if (!result.success) {
      alert(result.message)
    }
  }

  const playSong = (song, songList = songs) => {
    setQueue(songList)
    setCurrentSong(song)
    setIsPlaying(true)
  }

  const playNext = () => {
    if (!queue.length || !currentSong) return

    const currentIndex = queue.findIndex(
      (song) => song.id === currentSong.id
    )

    const nextIndex = (currentIndex + 1) % queue.length

    setCurrentSong(queue[nextIndex])
    setIsPlaying(true)
  }

  const playPrevious = () => {
    if (!queue.length || !currentSong) return

    const currentIndex = queue.findIndex(
      (song) => song.id === currentSong.id
    )

    const previousIndex =
      (currentIndex - 1 + queue.length) % queue.length

    setCurrentSong(queue[previousIndex])
    setIsPlaying(true)
  }

  const openPlaylist = (id) => {
    setSelectedPlaylistId(id)
    setActivePage('playlist')
  }

  const playlistSongs = getPlaylistSongs(selectedPlaylist)

  return (
    <div className="min-h-screen bg-[#121212] pb-24 text-white md:flex">

      {/* Sidebar */}
      <Sidebar
        activePage={activePage}
        onNavigate={navigate}
        playlists={playlists}
        onCreate={openCreateModal}
      />

      {/* Main Content */}
      <main className="min-w-0 flex-1 p-4 sm:p-6 md:p-8">

        {/* Header */}
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-green-400">
              YOUR MUSIC, YOUR WAY
            </p>

            <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
              {activePage === 'library'
                ? 'Music Library'
                : activePage === 'playlists'
                ? 'My Playlists'
                : selectedPlaylist?.name || 'Playlist'}
            </h1>
          </div>

          {activePage !== 'playlist' && (
            <Button onClick={openCreateModal}>
              <span className="flex items-center gap-2">
                <Plus size={17} />
                Create Playlist
              </span>
            </Button>
          )}
        </header>

        {/* Library Page */}
        {activePage === 'library' && (
          <section>
            <div className="mb-6 rounded-2xl bg-gradient-to-r from-green-900/50 to-[#202020] p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <Music size={30} className="text-green-400" />
                <h2 className="text-xl font-bold sm:text-2xl">
                  Discover Your Music
                </h2>
              </div>

              <p className="mt-2 text-sm text-gray-400">
                Explore songs and create your own playlists.
              </p>

              <p className="mt-4 text-sm text-gray-300">
                {songs.length} songs available
              </p>
            </div>

            {/* Search and Genre Filter */}
            <div className="mb-6 grid gap-3 sm:grid-cols-[1fr_180px]">
              <div className="relative">
                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <Input
                  value={search}
                  onChange={setSearch}
                  placeholder="Search songs or artists..."
                  className="pl-11"
                />
              </div>

              <select
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                className="rounded-lg border border-[#404040] bg-[#292929] px-4 py-3 text-sm text-white outline-none focus:border-green-500"
              >
                {genres.map((item) => (
                  <option key={item} value={item}>
                    {item === 'All' ? 'All Genres' : item}
                  </option>
                ))}
              </select>
            </div>

            {/* Choose playlist before adding songs */}
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <label className="text-sm text-gray-400">
                Add songs to:
              </label>

              <select
                value={selectedPlaylistId || ''}
                onChange={(e) => setSelectedPlaylistId(e.target.value || null)}
                className="max-w-full rounded-lg border border-[#404040] bg-[#292929] px-3 py-2 text-sm outline-none focus:border-green-500"
              >
                <option value="">Select playlist</option>

                {playlists.map((playlist) => (
                  <option key={playlist.id} value={playlist.id}>
                    {playlist.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-bold">All Songs</h2>

              <span className="text-xs text-gray-400">
                {filteredSongs.length} results
              </span>
            </div>

            {/* Song List */}
            {loading ? (
              <div className="py-20 text-center text-gray-400">
                Loading songs...
              </div>
            ) : error ? (
              <div className="py-20 text-center text-red-400">
                {error}
              </div>
            ) : filteredSongs.length === 0 ? (
              <div className="rounded-xl bg-[#202020] py-16 text-center">
                <Search className="mx-auto mb-3 text-gray-500" size={30} />
                <p className="font-semibold">No songs found</p>
                <p className="mt-1 text-sm text-gray-400">
                  Try another search or genre.
                </p>
              </div>
            ) : (
              <div className="space-y-1">
                {filteredSongs.map((song) => (
                  <SongRow
                    key={song.id}
                    song={song}
                    onAdd={() => handleAddSong(song)}
                    onPlay={() => playSong(song, filteredSongs)}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {/* Playlists Page */}
        {activePage === 'playlists' && (
          <section>
            {playlists.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#444] py-20 text-center">
                <ListMusic
                  size={45}
                  className="mx-auto mb-4 text-gray-500"
                />

                <h2 className="text-lg font-bold">
                  No playlists yet
                </h2>

                <p className="mt-2 text-sm text-gray-400">
                  Create your first playlist to organize your music.
                </p>

                <Button onClick={openCreateModal} className="mt-5">
                  <span className="flex items-center gap-2">
                    <Plus size={17} />
                    Create Playlist
                  </span>
                </Button>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {playlists.map((playlist) => (
                  <PlaylistCard
                    key={playlist.id}
                    playlist={playlist}
                    songCount={playlist.songIds.length}
                    totalDuration={getTotalDuration(playlist)}
                    onOpen={() => openPlaylist(playlist.id)}
                    onRename={() => openRenameModal(playlist)}
                    onDelete={() => openDeleteModal(playlist)}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {/* Playlist Details Page */}
        {activePage === 'playlist' && (
          <section>
            {!selectedPlaylist ? (
              <div className="py-16 text-center">
                <p className="text-gray-400">Playlist not found.</p>
                <Button
                  onClick={() => navigate('playlists')}
                  className="mt-4"
                >
                  Back to Playlists
                </Button>
              </div>
            ) : (
              <>
                <button
                  onClick={() => navigate('playlists')}
                  className="mb-5 flex items-center gap-2 text-sm text-gray-400 hover:text-green-400"
                >
                  <ArrowLeft size={17} />
                  Back to Playlists
                </button>

                <div className="mb-7 rounded-2xl bg-gradient-to-r from-green-900/50 to-[#202020] p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-sm text-green-400">
                        YOUR COLLECTION
                      </p>

                      <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                        {selectedPlaylist.name}
                      </h2>

                      <p className="mt-3 text-sm text-gray-300">
                        {playlistSongs.length} songs ·{' '}
                        {getTotalDuration(selectedPlaylist)}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        variant="secondary"
                        onClick={() => openRenameModal(selectedPlaylist)}
                      >
                        <span className="flex items-center gap-2">
                          <Pencil size={15} />
                          Rename
                        </span>
                      </Button>

                      <Button
                        variant="danger"
                        onClick={() => openDeleteModal(selectedPlaylist)}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </div>

                  {playlistSongs.length > 0 && (
                    <Button
                      onClick={() => playSong(playlistSongs[0], playlistSongs)}
                      className="mt-6"
                    >
                      Play Playlist
                    </Button>
                  )}
                </div>

                <h3 className="mb-4 text-lg font-bold">Playlist Songs</h3>

                {playlistSongs.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-[#444] py-16 text-center">
                    <Music className="mx-auto mb-3 text-gray-500" size={35} />

                    <p className="font-semibold">This playlist is empty</p>

                    <p className="mt-2 text-sm text-gray-400">
                      Add songs from your music library.
                    </p>

                    <Button
                      onClick={() => navigate('library')}
                      className="mt-5"
                    >
                      Browse Music
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-1">
                    {playlistSongs.map((song, index) => (
                      <SongRow
                        key={song.id}
                        song={song}
                        isInPlaylist
                        index={index}
                        totalSongs={playlistSongs.length}
                        onRemove={() =>
                          removeSong(selectedPlaylist.id, song.id)
                        }
                        onMoveUp={() =>
                          reorderSong(selectedPlaylist.id, index, -1)
                        }
                        onMoveDown={() =>
                          reorderSong(selectedPlaylist.id, index, 1)
                        }
                      />
                    ))}
                  </div>
                )}
              </>
            )}
          </section>
        )}
      </main>

      {/* Player */}
      <PlayerBar
        currentSong={currentSong}
        isPlaying={isPlaying}
        onToggle={() => setIsPlaying((prev) => !prev)}
        onNext={playNext}
        onPrevious={playPrevious}
      />

      {/* Playlist Create / Rename Modal */}
      {(modalMode === 'create' || modalMode === 'rename') && (
        <Modal
          title={
            modalMode === 'create'
              ? 'Create Playlist'
              : 'Rename Playlist'
          }
          onClose={closeModal}
        >
          <form onSubmit={handleModalSubmit}>
            <label className="mb-2 block text-sm text-gray-300">
              Playlist Name
            </label>

            <Input
              value={playlistName}
              onChange={setPlaylistName}
              placeholder="Enter playlist name"
              className="mb-5"
            />

            <div className="flex justify-end gap-3">
              <Button variant="secondary" onClick={closeModal}>
                Cancel
              </Button>

              <Button type="submit">
                {modalMode === 'create' ? 'Create' : 'Save Changes'}
              </Button>
            </div>
          </form>
        </Modal>
      )}

      {/* Delete Confirmation Modal */}
      {modalMode === 'delete' && (
        <Modal title="Delete Playlist" onClose={closeModal}>
          <p className="mb-6 text-sm leading-6 text-gray-300">
            Are you sure you want to delete this playlist? This action
            cannot be undone.
          </p>

          <div className="flex justify-end gap-3">
            <Button variant="secondary" onClick={closeModal}>
              Cancel
            </Button>

            <Button variant="danger" onClick={handleDelete}>
              Delete Playlist
            </Button>
          </div>
        </Modal>
      )}
    </div>
  )
}

export default App
