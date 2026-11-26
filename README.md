# 🎵 Music Playlist Manager

A responsive Music Playlist Manager built using React, Vite, and Tailwind CSS. Users can explore songs, create and manage custom playlists, and control music playback through a simulated music player.

## 🚀 Features

### Music Library
- Display songs with title, artist, genre, and duration.
- Search songs by title or artist.
- Filter songs by genre.
- Add songs to selected playlists.

### Playlist Management
- Create custom playlists.
- Rename existing playlists.
- Delete playlists.
- Prevent duplicate playlist names.
- Add and remove songs from playlists.
- Prevent duplicate songs within a playlist.
- Reorder songs within a playlist.
- Display playlist song count and total duration.

### Music Player
- Simulated Play and Pause controls.
- Next and Previous song navigation.
- Display currently selected song.

### Data Persistence
- Save playlists using browser localStorage.
- Preserve playlist data after refreshing the page.

### Responsive Design
- Responsive interface for desktop, tablet, and mobile screens.
- Dark-themed music library interface.

## 🛠️ Technologies Used

- React.js
- Vite
- JavaScript
- Tailwind CSS
- Axios
- Lucide React
- HTML5
- CSS3
- Browser localStorage

## 📂 Project Structure

```text
music-playlist-manager/
│
├── public/
│   └── songs.json
│
├── src/
│   ├── components/
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Modal.jsx
│   │   ├── Sidebar.jsx
│   │   ├── SongRow.jsx
│   │   ├── PlaylistCard.jsx
│   │   └── PlayerBar.jsx
│   │
│   ├── hooks/
│   │   └── usePlaylists.js
│   │
│   ├── utils/
│   │   └── formatDuration.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd music-playlist-manager
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open in your browser

```text
http://localhost:5173/
```

## 🏗️ Build for Production

Run the following command:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## 🔍 Code Quality

ESLint is configured to identify potential code-quality issues.

```bash
npm run lint
```

## 🎧 Playback Note

This project currently uses simulated music playback controls. It does not stream actual audio files.

## 🌐 Deployment

The application can be deployed using Vercel.

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Select Vite as the framework.
4. Set the build command to `npm run build`.
5. Set the output directory to `dist`.
6. Deploy the application.

## 👩‍💻 Author
Sakshi Havaldar

Developed as a Frontend Developer assignment using React.js and Tailwind CSS.

---

**Music Playlist Manager — Your Music, Your Way.**