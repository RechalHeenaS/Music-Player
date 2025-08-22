document.addEventListener("DOMContentLoaded", () => {
  const songList = document.getElementById("songList");
  const audioPlayer = document.getElementById("audioPlayer");
  const currentSong = document.getElementById("currentSong");
  const playBtn = document.getElementById("playBtn");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const progress = document.getElementById("progress");
  const volume = document.getElementById("volume");
  const addSongBtn = document.getElementById("addSongBtn");
  const songInput = document.getElementById("songInput");
  const backBtn = document.getElementById("backBtn");

  let songs = [];
  let currentIndex = -1;

  // Helper → show "No song selected" if empty
  function checkEmptyList() {
    if (songs.length === 0) {
      songList.innerHTML = "<li>No song selected 🎵</li>";
      currentSong.textContent = "No song selected";
      audioPlayer.src = "";
    }
  }

  // Add songs
  addSongBtn.addEventListener("click", () => {
    songInput.click();
  });

  songInput.addEventListener("change", (event) => {
    const files = Array.from(event.target.files);

    // Remove placeholder
    if (songList.children.length === 1 && songList.firstChild.textContent.includes("No song")) {
      songList.innerHTML = "";
    }

    files.forEach(file => {
      songs.push(file);
      const li = document.createElement("li");
      li.textContent = "🎵 " + file.name;
      li.onclick = () => playSong(songs.indexOf(file));
      songList.appendChild(li);
    });
  });

  // Play selected song
  function playSong(index) {
    if (index >= 0 && index < songs.length) {
      currentIndex = index;
      const file = songs[index];
      const url = URL.createObjectURL(file);
      audioPlayer.src = url;
      audioPlayer.play();
      currentSong.textContent = file.name;
      playBtn.textContent = "⏸";
    }
  }

  // Play/Pause
  playBtn.addEventListener("click", () => {
    if (audioPlayer.src) {
      if (audioPlayer.paused) {
        audioPlayer.play();
        playBtn.textContent = "⏸";
      } else {
        audioPlayer.pause();
        playBtn.textContent = "▶";
      }
    }
  });

  // Prev song
  prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) playSong(currentIndex - 1);
  });

  // Next song
  nextBtn.addEventListener("click", () => {
    if (currentIndex < songs.length - 1) playSong(currentIndex + 1);
  });

  // Progress bar update
  audioPlayer.addEventListener("timeupdate", () => {
    if (audioPlayer.duration) {
      progress.value = (audioPlayer.currentTime / audioPlayer.duration) * 100;
    }
  });

  progress.addEventListener("input", () => {
    if (audioPlayer.duration) {
      audioPlayer.currentTime = (progress.value / 100) * audioPlayer.duration;
    }
  });

  // Volume control
  volume.addEventListener("input", () => {
    audioPlayer.volume = volume.value / 100;
  });

  // Back button → go to home page
  backBtn.addEventListener("click", () => {
    window.location.href = "index.html";
  });

  // Initial check
  checkEmptyList();
});
