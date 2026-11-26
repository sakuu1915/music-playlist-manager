
import { useEffect, useState } from 'react'

const STORAGE_KEY = 'music-playlists'

const getSavedPlaylists = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    const parsed = saved ? JSON.parse(saved) : []

    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export default function usePlaylists() {
  const [playlists, setPlaylists] = useState(getSavedPlaylists)

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(playlists)
    )
  }, [playlists])

  const createPlaylist = (name) => {
    const trimmedName = name.trim()

    if (!trimmedName) {
      return { success: false, message: 'Playlist name is required.' }
    }

    const exists = playlists.some(
      (playlist) =>
        playlist.name.toLowerCase() === trimmedName.toLowerCase()
    )

    if (exists) {
      return { success: false, message: 'Playlist name already exists.' }
    }

    const newPlaylist = {
      id: crypto.randomUUID(),
      name: trimmedName,
      songIds: [],
    }

    setPlaylists((prev) => [...prev, newPlaylist])

    return { success: true, playlist: newPlaylist }
  }

  const renamePlaylist = (id, name) => {
    const trimmedName = name.trim()

    if (!trimmedName) {
      return { success: false, message: 'Playlist name is required.' }
    }

    const exists = playlists.some(
      (playlist) =>
        playlist.id !== id &&
        playlist.name.toLowerCase() === trimmedName.toLowerCase()
    )

    if (exists) {
      return { success: false, message: 'Playlist name already exists.' }
    }

    setPlaylists((prev) =>
      prev.map((playlist) =>
        playlist.id === id
          ? { ...playlist, name: trimmedName }
          : playlist
      )
    )

    return { success: true }
  }

  const deletePlaylist = (id) => {
    setPlaylists((prev) =>
      prev.filter((playlist) => playlist.id !== id)
    )
  }

  const addSong = (playlistId, songId) => {
    const playlist = playlists.find((p) => p.id === playlistId)

    if (!playlist) {
      return { success: false, message: 'Playlist not found.' }
    }

    if (playlist.songIds.includes(songId)) {
      return { success: false, message: 'Song already added.' }
    }

    setPlaylists((prev) =>
      prev.map((playlist) =>
        playlist.id === playlistId
          ? { ...playlist, songIds: [...playlist.songIds, songId] }
          : playlist
      )
    )

    return { success: true }
  }

  const removeSong = (playlistId, songId) => {
    setPlaylists((prev) =>
      prev.map((playlist) =>
        playlist.id === playlistId
          ? {
              ...playlist,
              songIds: playlist.songIds.filter((id) => id !== songId),
            }
          : playlist
      )
    )
  }

  const reorderSong = (playlistId, songIndex, direction) => {
    setPlaylists((prev) =>
      prev.map((playlist) => {
        if (playlist.id !== playlistId) return playlist

        const songIds = [...playlist.songIds]
        const newIndex = songIndex + direction

        if (newIndex < 0 || newIndex >= songIds.length) {
          return playlist
        }

        ;[songIds[songIndex], songIds[newIndex]] = [
          songIds[newIndex],
          songIds[songIndex],
        ]

        return { ...playlist, songIds }
      })
    )
  }

  return {
    playlists,
    createPlaylist,
    renamePlaylist,
    deletePlaylist,
    addSong,
    removeSong,
    reorderSong,
  }
}
