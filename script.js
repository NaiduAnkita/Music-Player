// Songs database with working image URLs
const songsData = [
    {
        id: 1,
        name: "Sugar",
        artist: "Maroon 5",
        img: "https://picsum.photos/300/200?random=1",
        genre: "Pop",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
        id: 2,
        name: "Locked Away",
        artist: "R. City",
        img: "https://picsum.photos/300/200?random=2",
        genre: "Hip Hop",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    },
    {
        id: 3,
        name: "Counting Stars",
        artist: "OneRepublic",
        img: "https://picsum.photos/300/200?random=3",
        genre: "Pop",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
    },
    {
        id: 4,
        name: "Blinding Lights",
        artist: "The Weeknd",
        img: "https://picsum.photos/300/200?random=4",
        genre: "R&B",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
    },
    {
        id: 5,
        name: "Uptown Funk",
        artist: "Mark Ronson ft. Bruno Mars",
        img: "https://picsum.photos/300/200?random=5",
        genre: "Funk",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
    },
    {
        id: 6,
        name: "God's Plan",
        artist: "Drake",
        img: "https://picsum.photos/300/200?random=6",
        genre: "Hip Hop",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3"
    },
    {
        id: 7,
        name: "Shape of You",
        artist: "Ed Sheeran",
        img: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=200&fit=crop",
        genre: "Pop",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3"
    },
    {
        id: 8,
        name: "Rolling in the Deep",
        artist: "Adele",
        img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=200&fit=crop",
        genre: "Soul",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
    }
];

// Alternative image sources (fallback options)


// Application state variables
let currentSongIndex = 0;
let selectedPlaylist = null;
let playlistsStorage = JSON.parse(localStorage.getItem('musicPlayerPlaylists')) || {};
let currentFilteredSongs = [...songsData];

// DOM element references
const genreDropdown = document.getElementById('genreFilter');
const songSearchInput = document.getElementById('songSearch');
const playlistSearchInput = document.getElementById('playlistSearch');
const songsListContainer = document.getElementById('songsList');
const musicPlayer = document.getElementById('audioPlayer');
const songImage = document.getElementById('currentSongImage');
const songTitle = document.getElementById('currentSongTitle');
const songArtist = document.getElementById('currentSongArtist');
const previousButton = document.getElementById('prevBtn');
const playButton = document.getElementById('playBtn');
const nextButton = document.getElementById('nextBtn');
const addPlaylistButton = document.getElementById('addToPlaylistBtn');
const playlistNameInput = document.getElementById('newPlaylistName');
const createButton = document.getElementById('createPlaylistBtn');
const currentPlaylistDiv = document.getElementById('currentPlaylistContent');
const allPlaylistsDiv = document.getElementById('allPlaylistsContent');
const themeToggleButton = document.getElementById('toggleTheme');

// Initialize the music player application
function initializeApp() {
    populateGenreFilter();
    showSongs();
    renderCurrentSong(0);
    renderAllPlaylists();
    showCurrentPlaylist();
    loadSavedTheme();
    setupAllEventListeners();
}

// Function to populate genre filter dropdown
function populateGenreFilter() {
    const uniqueGenres = [...new Set(songsData.map(song => song.genre))];
    uniqueGenres.forEach(genre => {
        const optionElement = document.createElement('option');
        optionElement.value = genre;
        optionElement.textContent = genre;
        genreDropdown.appendChild(optionElement);
    });
}

// Function to show songs with filtering
function showSongs(filterByGenre = '', searchTerm = '') {
    currentFilteredSongs = songsData.filter(song => {
        const matchesGenre = !filterByGenre || song.genre === filterByGenre;
        const matchesSearch = !searchTerm || 
            song.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            song.artist.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesGenre && matchesSearch;
    });
    
    songsListContainer.innerHTML = '';
    
    if (currentFilteredSongs.length === 0) {
        songsListContainer.innerHTML = '<p class="empty-state">No songs found</p>';
        return;
    }
    
    currentFilteredSongs.forEach((song) => {
        const songButton = document.createElement('button');
        songButton.className = 'song-item';
        songButton.textContent = `${song.name} - ${song.artist}`;
        
        if (songsData[currentSongIndex].id === song.id) {
            songButton.classList.add('selected');
        }
        
        songButton.addEventListener('click', () => {
            const originalIndex = songsData.findIndex(s => s.id === song.id);
            renderCurrentSong(originalIndex);
        });
        
        songsListContainer.appendChild(songButton);
    });
}

// Function to render current song with image error handling
function renderCurrentSong(index) {
    if (index < 0 || index >= songsData.length) return;
    
    currentSongIndex = index;
    const currentSong = songsData[currentSongIndex];
    
    // Update song card with fallback image handling
    songImage.src = currentSong.img;
    songImage.alt = currentSong.name;
    
    // Add error handling for failed image loads
    songImage.onerror = function() {
        const fallbackIndex = currentSongIndex % fallbackImages.length;
        this.src = fallbackImages[fallbackIndex];
        
        // If fallback also fails, use a simple colored div
        this.onerror = function() {
            const colors = ['#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c'];
            const color = colors[currentSongIndex % colors.length];
            this.style.background = color;
            this.style.display = 'flex';
            this.style.alignItems = 'center';
            this.style.justifyContent = 'center';
            this.style.color = 'white';
            this.style.fontSize = '16px';
            this.style.fontWeight = 'bold';
            this.alt = currentSong.name;
            this.title = currentSong.name;
        };
    };
    
    songTitle.textContent = currentSong.name;
    songArtist.textContent = currentSong.artist;
    musicPlayer.src = currentSong.src;
    
    updatePlayButtonIcon();
    showSongs(genreDropdown.value, songSearchInput.value);
}

// Control functions
function playPreviousSong() {
    const newIndex = currentSongIndex > 0 ? currentSongIndex - 1 : songsData.length - 1;
    renderCurrentSong(newIndex);
}

function playNextSong() {
    const newIndex = currentSongIndex < songsData.length - 1 ? currentSongIndex + 1 : 0;
    renderCurrentSong(newIndex);
}

function togglePlayPause() {
    if (musicPlayer.paused) {
        musicPlayer.play().catch(error => {
            console.log('Playback failed:', error);
        });
    } else {
        musicPlayer.pause();
    }
}

function updatePlayButtonIcon() {
    playButton.textContent = musicPlayer.paused ? '▶' : '⏸';
}

// Playlist functions
function createPlaylist() {
    const playlistName = playlistNameInput.value.trim();
    
    if (!playlistName) {
        alert('Please enter a playlist name');
        return;
    }
    
    if (playlistsStorage[playlistName]) {
        alert('Playlist already exists');
        return;
    }
    
    playlistsStorage[playlistName] = [];
    playlistNameInput.value = '';
    savePlaylistsToLocalStorage();
    renderAllPlaylists();
    
    selectedPlaylist = playlistName;
    showCurrentPlaylist();
}

// function addToPlaylist() {
//     if (!selectedPlaylist) {
//         alert('Please select a playlist first');
//         return;
//     }
    
//     const currentSong = songsData[currentSongIndex];
//     const songExists = playlistsStorage[selectedPlaylist].some(song => song.id === currentSong.id);
    
//     if (!songExists) {
//         playlistsStorage[selectedPlaylist].push(currentSong);
//         savePlaylistsToLocalStorage();
//         showCurrentPlaylist();
//         alert(`"${currentSong.name}" added to ${selectedPlaylist}`);
//     } else {
//         alert('Song already exists in this playlist');
//     }
// }
function addToPlaylist() {
    if (!selectedPlaylist) {
        alert('Please select a playlist first');
        return;
    }
    
    const currentSong = songsData[currentSongIndex];
    
    // Debug: Check if song exists
    console.log('Adding song:', currentSong);
    console.log('To playlist:', selectedPlaylist);
    
    const songExists = playlistsStorage[selectedPlaylist].some(song => song.id === currentSong.id);
    
    if (!songExists) {
        playlistsStorage[selectedPlaylist].push(currentSong);
        savePlaylistsToLocalStorage();
        
        // Force re-render both current playlist and all playlists
        showCurrentPlaylist();
        renderAllPlaylists();
        
        console.log('Playlist after adding:', playlistsStorage[selectedPlaylist]);
        alert(`"${currentSong.name}" added to ${selectedPlaylist}`);
    } else {
        alert('Song already exists in this playlist');
    }
}


function removeFromPlaylist(songId) {
    if (!selectedPlaylist) return;
    
    playlistsStorage[selectedPlaylist] = playlistsStorage[selectedPlaylist].filter(song => song.id !== songId);
    savePlaylistsToLocalStorage();
    showCurrentPlaylist();
    renderAllPlaylists();
}

function selectPlaylist(playlistName) {
    selectedPlaylist = playlistName;
    showCurrentPlaylist();
    renderAllPlaylists();
}

// function renderAllPlaylists() {
//     const searchTerm = playlistSearchInput.value.toLowerCase();
//     const filteredPlaylists = Object.keys(playlistsStorage).filter(name => 
//         name.toLowerCase().includes(searchTerm)
//     );
    
//     allPlaylistsDiv.innerHTML = '';
    
//     if (filteredPlaylists.length === 0) {
//         allPlaylistsDiv.innerHTML = '<p class="empty-state">No playlists found</p>';
//         return;
//     }
    
//     filteredPlaylists.forEach(playlistName => {
//         const playlistButton = document.createElement('button');
//         playlistButton.className = 'playlist-item';
//         playlistButton.textContent = `${playlistName} (${playlistsStorage[playlistName].length} songs)`;
        
//         if (selectedPlaylist === playlistName) {
//             playlistButton.classList.add('selected');
//         }
        
//         playlistButton.addEventListener('click', () => {
//             selectPlaylist(playlistName);
//         });
        
//         allPlaylistsDiv.appendChild(playlistButton);
//     });
// }

function renderAllPlaylists() {
    const searchTerm = playlistSearchInput.value.toLowerCase();
    const filteredPlaylists = Object.keys(playlistsStorage).filter(name => 
        name.toLowerCase().includes(searchTerm)
    );
    
    allPlaylistsDiv.innerHTML = '';
    
    if (filteredPlaylists.length === 0) {
        allPlaylistsDiv.innerHTML = '<p class="empty-state">No playlists found</p>';
        return;
    }
    
    filteredPlaylists.forEach(playlistName => {
        const playlistButton = document.createElement('button');
        playlistButton.className = 'playlist-item';
        
        // Ensure fresh count calculation
        const currentSongs = playlistsStorage[playlistName] || [];
        const songCount = currentSongs.length;
        
        playlistButton.textContent = `${playlistName} (${songCount} songs)`;
        
        if (selectedPlaylist === playlistName) {
            playlistButton.classList.add('selected');
        }
        
        playlistButton.addEventListener('click', () => {
            selectPlaylist(playlistName);
        });
        
        allPlaylistsDiv.appendChild(playlistButton);
    });
}

// function renderAllPlaylists() {
//     const searchTerm = playlistSearchInput.value.toLowerCase();
//     const filteredPlaylists = Object.keys(playlistsStorage).filter(name => 
//         name.toLowerCase().includes(searchTerm)
//     );
    
//     allPlaylistsDiv.innerHTML = '';
    
//     if (filteredPlaylists.length === 0) {
//         allPlaylistsDiv.innerHTML = '<p class="empty-state">No playlists found</p>';
//         return;
//     }
    
//     filteredPlaylists.forEach(playlistName => {
//         const playlistButton = document.createElement('button');
//         playlistButton.className = 'playlist-item';
        
//         // Ensure fresh count calculation
//         const currentSongs = playlistsStorage[playlistName] || [];
//         const songCount = currentSongs.length;
        
//         playlistButton.textContent = `${playlistName} (${songCount} songs)`;
        
//         if (selectedPlaylist === playlistName) {
//             playlistButton.classList.add('selected');
//         }
        
//         playlistButton.addEventListener('click', () => {
//             selectPlaylist(playlistName);
//         });
        
//         allPlaylistsDiv.appendChild(playlistButton);
//     });
// }


function showCurrentPlaylist() {
    if (!selectedPlaylist || !playlistsStorage[selectedPlaylist]) {
        currentPlaylistDiv.innerHTML = '<p class="empty-state">No playlist selected</p>';
        return;
    }
    
    const playlistSongs = playlistsStorage[selectedPlaylist];
    
    if (playlistSongs.length === 0) {
        currentPlaylistDiv.innerHTML = '<p class="empty-state">Playlist is empty</p>';
        return;
    }
    
    currentPlaylistDiv.innerHTML = '';
    playlistSongs.forEach(song => {
        const songContainer = document.createElement('div');
        songContainer.className = 'playlist-song';
        
        const songInfo = document.createElement('span');
        songInfo.textContent = `${song.name} - ${song.artist}`;
        
        const removeButton = document.createElement('button');
        removeButton.className = 'remove-btn';
        removeButton.textContent = '✖';
        removeButton.title = 'Remove from playlist';
        removeButton.addEventListener('click', () => {
            removeFromPlaylist(song.id);
        });
        
        songContainer.appendChild(songInfo);
        songContainer.appendChild(removeButton);
        currentPlaylistDiv.appendChild(songContainer);
    });
}

// Theme functions
function toggleTheme() {
    const currentTheme = document.body.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.body.setAttribute('data-theme', newTheme);
    localStorage.setItem('musicPlayerTheme', newTheme);
    updateThemeButtonIcon(newTheme);
}

function updateThemeButtonIcon(theme) {
    themeToggleButton.textContent = theme === 'light' ? '🌙' : '☀️';
}

function loadSavedTheme() {
    const savedTheme = localStorage.getItem('musicPlayerTheme') || 'light';
    document.body.setAttribute('data-theme', savedTheme);
    updateThemeButtonIcon(savedTheme);
}

function savePlaylistsToLocalStorage() {
    localStorage.setItem('musicPlayerPlaylists', JSON.stringify(playlistsStorage));
}

// Event listeners setup
function setupAllEventListeners() {
    genreDropdown.addEventListener('change', (e) => {
        showSongs(e.target.value, songSearchInput.value);
    });

    songSearchInput.addEventListener('input', (e) => {
        showSongs(genreDropdown.value, e.target.value);
    });

    playlistSearchInput.addEventListener('input', () => {
        renderAllPlaylists();
    });

    previousButton.addEventListener('click', playPreviousSong);
    playButton.addEventListener('click', togglePlayPause);
    nextButton.addEventListener('click', playNextSong);
    addPlaylistButton.addEventListener('click', addToPlaylist);
    createButton.addEventListener('click', createPlaylist);
    themeToggleButton.addEventListener('click', toggleTheme);

    musicPlayer.addEventListener('play', updatePlayButtonIcon);
    musicPlayer.addEventListener('pause', updatePlayButtonIcon);
    musicPlayer.addEventListener('ended', playNextSong);
    
    musicPlayer.addEventListener('error', (e) => {
        console.error('Audio loading error:', e);
    });

    document.addEventListener('keydown', (e) => {
        if (e.target.tagName === 'INPUT') return;
        
        switch(e.key) {
            case ' ':
                e.preventDefault();
                togglePlayPause();
                break;
            case 'ArrowLeft':
                e.preventDefault();
                playPreviousSong();
                break;
            case 'ArrowRight':
                e.preventDefault();
                playNextSong();
                break;
        }
    });

    playlistNameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            createPlaylist();
        }
    });
}

// Initialize application
document.addEventListener('DOMContentLoaded', initializeApp);

if (document.readyState !== 'loading') {
    initializeApp();
}
