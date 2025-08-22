let songs = [];
let currentSongIndex = 0;
let audio = new Audio();

window.onload = () => {
  const urlParams = new URLSearchParams(window.location.search);
  const folder = urlParams.get("folder");
  if (folder) {
    document.getElementById("category-title").innerText = folder.toUpperCase() + " SONGS";
    // Example preloaded songs (replace with your mp3 file names)
    if (folder === "feelgood") {
      songs = ["songs/feelgood/song1.mp3", "songs/feelgood/song2.mp3"];
    } else if (folder === "romantic") {
      songs = ["songs/romantic/song1.mp3", "songs/romantic/song2.mp3"];
    } else if (folder === "workout") {
      songs = ["songs/workout/song1.mp3", "songs/workout/song2.mp3"];
    }
    renderPlaylist();
  }
};

function renderPlaylist() {
  const playlistEl = document.getElementById("playlist");
  playlistEl.innerHTML = "";
  songs.forEach((song, i) => {
    const li = document.createElement("li");
    li.innerText = song.split("/").pop();
    li.onclick = () => playSong(i);
    playlistEl.appendChild(li);
  });
}

function playSong(index) {
  currentSongIndex = index;
  audio.src = songs[index];
  audio.play();
}

function togglePlay() {
  if (audio.paused) audio.play();
  else audio.pause();
}

function nextSong() {
  currentSongIndex = (currentSongIndex + 1) % songs.length;
  playSong(currentSongIndex);
}

function prevSong() {
  currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
  playSong(currentSongIndex);
}

function setVolume(vol) {
  audio.volume = vol;
}

function addSong() {
  const fileInput = document.getElementById("songFile");
  const file = fileInput.files[0];
  if (file) {
    const url = URL.createObjectURL(file);
    songs.push(url);
    renderPlaylist();
  }
}
