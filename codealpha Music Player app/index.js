const songs = [
{
title: "Song 1",
artist: "Artist 1",
src: "song1.mp3"
},
{
title: "Song 2",
artist: "Artist 2",
src: "song2.mp3"
},
{
title: "Song 3",
artist: "Artist 3",
src: "song3.mp3"
}
];

const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

const title = document.getElementById("title");
const artist = document.getElementById("artist");

const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");

const playlist = document.getElementById("playlist");

let songIndex = 0;
let isPlaying = false;

loadSong(songIndex);

function loadSong(index){
audio.src = songs[index].src;
title.textContent = songs[index].title;
artist.textContent = songs[index].artist;
}

function playSong(){
audio.play();
isPlaying = true;
playBtn.textContent = "⏸";
}

function pauseSong(){
audio.pause();
isPlaying = false;
playBtn.textContent = "▶";
}

playBtn.addEventListener("click", () => {
isPlaying ? pauseSong() : playSong();
});

nextBtn.addEventListener("click", () => {
songIndex++;
if(songIndex > songs.length - 1){
songIndex = 0;
}
loadSong(songIndex);
playSong();
});

prevBtn.addEventListener("click", () => {
songIndex--;
if(songIndex < 0){
songIndex = songs.length - 1;
}
loadSong(songIndex);
playSong();
});

audio.addEventListener("timeupdate", () => {

const progressPercent =
(audio.currentTime / audio.duration) * 100;

progress.value = progressPercent || 0;

currentTimeEl.textContent =
formatTime(audio.currentTime);

durationEl.textContent =
formatTime(audio.duration);
});

progress.addEventListener("input", () => {
audio.currentTime =
(progress.value / 100) * audio.duration;
});

volume.addEventListener("input", () => {
audio.volume = volume.value;
});

function formatTime(time){
if(isNaN(time)) return "0:00";

let min = Math.floor(time / 60);
let sec = Math.floor(time % 60);

if(sec < 10) sec = "0" + sec;

return `${min}:${sec}`;
}

audio.addEventListener("ended", () => {
songIndex++;
if(songIndex > songs.length - 1){
songIndex = 0;
}
loadSong(songIndex);
playSong();
});

songs.forEach((song,index)=>{
const li = document.createElement("li");

li.textContent =
`${song.title} - ${song.artist}`;

li.addEventListener("click",()=>{
songIndex = index;
loadSong(songIndex);
playSong();
});

playlist.appendChild(li);
});