const songs=[
{
title:"Song 1",
artist:"Artist 1",
src:"songs/song1.mp3",
cover:"images/cover1.jpg"
},
{
title:"Song 2",
artist:"Artist 2",
src:"songs/song2.mp3",
cover:"images/cover2.jpg"
},
{
title:"Song 3",
artist:"Artist 3",
src:"songs/song3.mp3",
cover:"images/cover3.jpg"
}
];

let index=0;
let repeat=false;

const audio=document.getElementById("audio");
const cover=document.getElementById("cover");
const title=document.getElementById("title");
const artist=document.getElementById("artist");
const playBtn=document.getElementById("playBtn");
const progress=document.getElementById("progress");
const currentTime=document.getElementById("currentTime");
const duration=document.getElementById("duration");
const volume=document.getElementById("volume");

function loadSong(i){
index=i;
audio.src=songs[i].src;
cover.src=songs[i].cover;
title.innerHTML=songs[i].title;
artist.innerHTML=songs[i].artist;
audio.load();
}

loadSong(index);

function playPause(){
if(audio.paused){
audio.play();
playBtn.innerHTML="⏸";
}else{
audio.pause();
playBtn.innerHTML="▶";
}
}

function nextSong(){
index=(index+1)%songs.length;
loadSong(index);
audio.play();
playBtn.innerHTML="⏸";
}

function previousSong(){
index=(index-1+songs.length)%songs.length;
loadSong(index);
audio.play();
playBtn.innerHTML="⏸";
}

audio.addEventListener("timeupdate",()=>{

progress.value=(audio.currentTime/audio.duration)*100||0;

currentTime.innerHTML=format(audio.currentTime);

duration.innerHTML=format(audio.duration);

});

progress.oninput=function(){
audio.currentTime=(progress.value/100)*audio.duration;
};

function format(t){
if(isNaN(t)) return "0:00";
let m=Math.floor(t/60);
let s=Math.floor(t%60);
if(s<10)s="0"+s;
return m+":"+s;
}

volume.oninput=function(){
audio.volume=this.value;
};

function muteSong(){
audio.muted=!audio.muted;
}

function shuffleSongs(){
index=Math.floor(Math.random()*songs.length);
loadSong(index);
audio.play();
}

function repeatSong(){
repeat=!repeat;
alert(repeat?"Repeat ON":"Repeat OFF");
}

audio.onended=function(){
if(repeat){
audio.play();
}else{
nextSong();
}
};

function toggleTheme(){
document.body.classList.toggle("dark");
}

document.addEventListener("keydown",(e)=>{

if(e.code==="Space"){
e.preventDefault();
playPause();
}

if(e.key==="ArrowRight"){
nextSong();
}

if(e.key==="ArrowLeft"){
previousSong();
}

});