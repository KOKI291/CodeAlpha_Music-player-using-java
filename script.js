const audio = document.getElementById("audio");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const title = document.getElementById("song-title");
const artist = document.getElementById("artist-name");

const progress = document.getElementById("progress");
const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");

const volume = document.getElementById("volume");

const fileInput = document.getElementById("fileInput");
const playlist = document.getElementById("playlist");

const autoplay = document.getElementById("autoplay");

let songs = [];
let currentIndex = 0;


// Add Songs
fileInput.addEventListener("change", function(event) {

    const files = Array.from(event.target.files);

    files.forEach(file => {

        if (!file.type.startsWith("audio/")) return;

        songs.push({
            name: file.name.replace(/\.[^/.]+$/, ""),
            artist: "Local Music",
            url: URL.createObjectURL(file)
        });

    });

    displayPlaylist();

    if (songs.length > 0 && audio.src === "") {
        loadSong(0);
    }

    fileInput.value = "";

});


// Display Playlist
function displayPlaylist() {

    playlist.innerHTML = "";

    songs.forEach((song, index) => {

        const li = document.createElement("li");

        li.textContent = song.name;

        if (index === currentIndex) {
            li.classList.add("active");
        }

        li.addEventListener("click", function() {
            loadSong(index);
            playSong();
        });

        playlist.appendChild(li);

    });

}


// Load Song
function loadSong(index) {

    if (songs.length === 0) return;

    currentIndex = index;

    audio.src = songs[currentIndex].url;

    title.textContent = songs[currentIndex].name;

    artist.textContent = songs[currentIndex].artist;

    audio.load();

    playBtn.textContent = "▶";

    displayPlaylist();

}


// Play Song
function playSong() {

    if (!audio.src) return;

    audio.play();

    playBtn.textContent = "⏸";

}


// Pause Song
function pauseSong() {

    audio.pause();

    playBtn.textContent = "▶";

}


// Play/Pause Button
playBtn.addEventListener("click", function() {

    if (!audio.src) return;

    if (audio.paused) {
        playSong();
    } else {
        pauseSong();
    }

});


// Next Song
nextBtn.addEventListener("click", function() {

    if (songs.length === 0) return;

    currentIndex = (currentIndex + 1) % songs.length;

    loadSong(currentIndex);

    playSong();

});


// Previous Song
prevBtn.addEventListener("click", function() {

    if (songs.length === 0) return;

    currentIndex = (currentIndex - 1 + songs.length) % songs.length;

    loadSong(currentIndex);

    playSong();

});


// Autoplay
audio.addEventListener("ended", function() {

    if (autoplay.checked && songs.length > 0) {

        currentIndex = (currentIndex + 1) % songs.length;

        loadSong(currentIndex);

        playSong();

    } else {

        pauseSong();

    }

});


// Duration
audio.addEventListener("loadedmetadata", function() {

    duration.textContent = formatTime(audio.duration);

});


// Progress Bar
audio.addEventListener("timeupdate", function() {

    if (audio.duration) {

        progress.value = (audio.currentTime / audio.duration) * 100;

        currentTime.textContent = formatTime(audio.currentTime);

    }

});


// Change Song Time
progress.addEventListener("input", function() {

    if (audio.duration) {

        audio.currentTime = (progress.value / 100) * audio.duration;

    }

});


// Volume Control
volume.addEventListener("input", function() {

    audio.volume = volume.value;

});


// Time Format
function formatTime(time) {

    if (!Number.isFinite(time)) return "0:00";

    const minutes = Math.floor(time / 60);

    const seconds = Math.floor(time % 60);

    return minutes + ":" + String(seconds).padStart(2, "0");

}


// Keyboard Support
document.addEventListener("keydown", function(event) {

    if (event.target.matches("input")) return;

    if (event.code === "Space") {

        event.preventDefault();

        if (audio.paused) {
            playSong();
        } else {
            pauseSong();
        }

    }

    if (event.code === "ArrowRight") {
        nextBtn.click();
    }

    if (event.code === "ArrowLeft") {
        prevBtn.click();
    }

});