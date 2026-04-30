// ================================================================
// PART 1 — Track Class
// ================================================================
class Track {
    constructor(title, artist, genre, src) {
      this.title = title;
      this.artist = artist;
      this.genre = genre;
      this.src = src;
      this._playCount = 0;
    }
  
    get playCount() {
      return this._playCount;
    }
  
    incrementPlay() {
      this._playCount++;
    }
  
    getInfo() {
      return `"${this.title}" by ${this.artist} [${this.genre}]`;
    }
  
    toString() {
      return this.getInfo();
    }
  }
  
  // ================================================================
  // PART 2 — MusicPlayer Class
  // ================================================================
  class MusicPlayer {
    constructor(audioElementId) {
      this.audio = document.getElementById(audioElementId);
      this.tracks = [];
      this.currentIndex = -1;
      this.isPlaying = false;
    }
  
    loadTracks(trackDataArray) {
      this.tracks = trackDataArray.map(
        t => new Track(t.title, t.artist, t.genre, t.src)
      );
  
      renderTrackList();
      addLog(`Loaded ${this.tracks.length} tracks`);
    }
  
    play(index) {
      this.currentIndex = index;
  
      const track = this.tracks[index];
  
      this.audio.src = track.src;
      this.audio.play();
  
      this.isPlaying = true;
  
      track.incrementPlay();
  
      updatePlayerUI(track);
  
      addLog(`▶ Now playing: ${track.getInfo()}`);
    }
  
    pause() {
      this.audio.pause();
      this.isPlaying = false;
  
      addLog("⏸ Paused");
  
      document.getElementById("playBtn").textContent = "▶";
      document.getElementById("playBtn").classList.remove("playing");
      document.getElementById("playerArt").classList.remove("playing");
    }
  
    next() {
      const nextIndex = (this.currentIndex + 1) % this.tracks.length;
      this.play(nextIndex);
    }
  
    prev() {
      const prevIndex =
        (this.currentIndex - 1 + this.tracks.length) % this.tracks.length;
  
      this.play(prevIndex);
    }
  
    setVolume(value) {
      this.audio.volume = value;
  
      document.getElementById("volPct").textContent =
        Math.round(value * 100) + "%";
  
      addLog(`🔊 Volume set to ${Math.round(value * 100)}%`);
    }
  
    getTrackCount() {
      return this.tracks.length;
    }
  }
  
  // ================================================================
  // PART 3 — Playlist Class
  // ================================================================
  class Playlist {
    constructor(name) {
      this.name = name;
      this.tracks = [];
    }
  
    addTrack(track) {
      this.tracks.push(track);
      addLog(`Added "${track.title}" to playlist "${this.name}"`);
    }
  
    removeTrack(title) {
      this.tracks = this.tracks.filter(
        t => t.title.toLowerCase() !== title.toLowerCase()
      );
  
      addLog(`Removed "${title}" from playlist "${this.name}"`);
    }
  
    getTracks() {
      return this.tracks;
    }
  
    getSummary() {
      return `${this.name} — ${this.tracks.length} track(s)`;
    }
  }
  
  // ================================================================
  // GLOBAL SETUP
  // ================================================================
  const player = new MusicPlayer("audioPlayer");
  player.loadTracks(TRACKS);
  
  const playlists = [];
  const favourites = new Playlist("My Favourites");
  
  setTimeout(() => {
    favourites.addTrack(player.tracks[0]);
    favourites.addTrack(player.tracks[1]);
    favourites.addTrack(player.tracks[2]);
  
    playlists.push(favourites);
    renderPlaylists();
  }, 100);
  
  // ================================================================
  // PART 4 — UI WIRING
  // ================================================================
  document.getElementById("playBtn").addEventListener("click", () => {
    if (player.isPlaying) {
      player.pause();
    } else {
      if (player.currentIndex === -1) {
        player.play(0);
      } else {
        player.play(player.currentIndex);
      }
    }
  });
  
  document.getElementById("nextBtn").addEventListener("click", () => {
    player.next();
  });
  
  document.getElementById("prevBtn").addEventListener("click", () => {
    player.prev();
  });
  
  document.getElementById("volumeSlider").addEventListener("input", (e) => {
    player.setVolume(parseFloat(e.target.value));
  });
  
  document.getElementById("clearLogBtn").addEventListener("click", () => {
    document.getElementById("logEntries").innerHTML =
      '<div class="log-placeholder">Events will appear here as you interact with the player.</div>';
  });
  
  document.getElementById("createPlaylistBtn").addEventListener("click", () => {
    const name = prompt("Enter playlist name:");
    if (!name) return;
  
    const p = new Playlist(name);
    playlists.push(p);
  
    addLog(`Created playlist "${name}"`);
    renderPlaylists();
  });
  