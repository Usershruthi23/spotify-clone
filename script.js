/* ============================================
   SPOTIFY WEB PLAYER CLONE — script.js
   ============================================ */

/* =========================
   SONG DATA
========================= */

const songs = [
  {
    title: "Blinding Lights",
    artist: "The Weeknd",
    image: "https://picsum.photos/seed/song1/300/300",
    duration: "3:55"
  },
  {
    title: "Stay",
    artist: "Justin Bieber",
    image: "https://picsum.photos/seed/song2/300/300",
    duration: "2:48"
  },
  {
    title: "Levitating",
    artist: "Dua Lipa",
    image: "https://picsum.photos/seed/song3/300/300",
    duration: "3:24"
  },
  {
    title: "Peaches",
    artist: "Justin Bieber",
    image: "https://picsum.photos/seed/song4/300/300",
    duration: "3:12"
  },
  {
    title: "As It Was",
    artist: "Harry Styles",
    image: "https://picsum.photos/seed/song5/300/300",
    duration: "2:59"
  },
  {
    title: "Save Your Tears",
    artist: "The Weeknd",
    image: "https://picsum.photos/seed/song6/300/300",
    duration: "3:08"
  },
  {
    title: "Calm Down",
    artist: "Rema",
    image: "https://picsum.photos/seed/song7/300/300",
    duration: "3:40"
  },
  {
    title: "Starboy",
    artist: "The Weeknd",
    image: "https://picsum.photos/seed/song8/300/300",
    duration: "4:10"
  }
];

/* =========================
   ARTISTS
========================= */

const artists = [
  {
    name: "The Weeknd",
    image: "https://picsum.photos/seed/artist1/300/300"
  },
  {
    name: "Dua Lipa",
    image: "https://picsum.photos/seed/artist2/300/300"
  },
  {
    name: "Taylor Swift",
    image: "https://picsum.photos/seed/artist3/300/300"
  },
  {
    name: "Drake",
    image: "https://picsum.photos/seed/artist4/300/300"
  },
  {
    name: "Justin Bieber",
    image: "https://picsum.photos/seed/artist5/300/300"
  }
];

/* =========================
   SELECT ELEMENTS
========================= */

const recentGrid = document.getElementById("recentGrid");
const trendingGrid = document.getElementById("trendingGrid");
const madeForYouGrid = document.getElementById("madeForYouGrid");
const featuredGrid = document.getElementById("featuredGrid");
const artistGrid = document.getElementById("artistGrid");
const chartsList = document.getElementById("chartsList");

const playerTitle = document.getElementById("playerTitle");
const playerArtist = document.getElementById("playerArtist");
const playerThumb = document.getElementById("playerThumb");

const playBtn = document.getElementById("playBtn");
const playIcon = document.getElementById("playIcon");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

const progressFill = document.getElementById("progressFill");
const progressBar = document.getElementById("progressBar");

const volumeFill = document.getElementById("volumeFill");
const volumeBar = document.getElementById("volumeBar");

const likeBtn = document.getElementById("likeBtn");

const hamburger = document.getElementById("hamburger");
const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");

const topSearch = document.getElementById("topSearch");
const clearSearch = document.getElementById("clearSearch");

const equalizer = document.getElementById("equalizer");

let currentSong = 0;
let isPlaying = false;
let progress = 32;
let volume = 70;

/* =========================
   CREATE MUSIC CARD
========================= */

function createMusicCard(song, index) {
  return `
    <div class="music-card fade-in" data-index="${index}">
      <div class="card-img-wrap">
        <img src="${song.image}" alt="${song.title}">
        
        <button class="float-play">
          <i class="fas fa-play"></i>
        </button>
      </div>

      <h3 class="card-title">${song.title}</h3>
      <p class="card-sub">${song.artist}</p>
    </div>
  `;
}

/* =========================
   CREATE ARTIST CARD
========================= */

function createArtistCard(artist) {
  return `
    <div class="music-card fade-in">
      <div class="card-img-wrap">
        <img src="${artist.image}" alt="${artist.name}">

        <button class="float-play">
          <i class="fas fa-play"></i>
        </button>
      </div>

      <h3 class="card-title">${artist.name}</h3>
      <p class="card-sub">Artist</p>
    </div>
  `;
}

/* =========================
   CREATE CHART ITEM
========================= */

function createChartItem(song, index) {
  return `
    <div class="chart-item" data-index="${index}">
      <span class="chart-num">${index + 1}</span>

      <img class="chart-img" src="${song.image}" alt="${song.title}">

      <div class="chart-info">
        <p class="chart-title">${song.title}</p>
        <p class="chart-artist">${song.artist}</p>
      </div>

      <span class="chart-duration">${song.duration}</span>
    </div>
  `;
}

/* =========================
   LOAD ALL CONTENT
========================= */

function loadContent() {

  recentGrid.innerHTML =
    songs.map((song, index) =>
      createMusicCard(song, index)
    ).join("");

  trendingGrid.innerHTML =
    songs.slice().reverse().map((song, index) =>
      createMusicCard(song, index)
    ).join("");

  madeForYouGrid.innerHTML =
    songs.map((song, index) =>
      createMusicCard(song, index)
    ).join("");

  featuredGrid.innerHTML =
    songs.slice().reverse().map((song, index) =>
      createMusicCard(song, index)
    ).join("");

  artistGrid.innerHTML =
    artists.map((artist) =>
      createArtistCard(artist)
    ).join("");

  chartsList.innerHTML =
    songs.map((song, index) =>
      createChartItem(song, index)
    ).join("");
}

loadContent();

/* =========================
   UPDATE PLAYER
========================= */

function updatePlayer(songIndex) {

  currentSong = songIndex;

  const song = songs[songIndex];

  playerTitle.textContent = song.title;
  playerArtist.textContent = song.artist;
  playerThumb.src = song.image;
}

/* =========================
   PLAY SONG
========================= */

function playSong() {

  isPlaying = true;

  playIcon.classList.remove("fa-play");
  playIcon.classList.add("fa-pause");

  equalizer.classList.add("active");

  playerThumb.classList.add("playing");
}

/* =========================
   PAUSE SONG
========================= */

function pauseSong() {

  isPlaying = false;

  playIcon.classList.remove("fa-pause");
  playIcon.classList.add("fa-play");

  equalizer.classList.remove("active");

  playerThumb.classList.remove("playing");
}

/* =========================
   PLAY / PAUSE BUTTON
========================= */

playBtn.addEventListener("click", () => {

  if (isPlaying) {
    pauseSong();
  } else {
    playSong();
  }

});

/* =========================
   NEXT SONG
========================= */

nextBtn.addEventListener("click", () => {

  currentSong++;

  if (currentSong >= songs.length) {
    currentSong = 0;
  }

  updatePlayer(currentSong);

  if (isPlaying) {
    playSong();
  }

});

/* =========================
   PREVIOUS SONG
========================= */

prevBtn.addEventListener("click", () => {

  currentSong--;

  if (currentSong < 0) {
    currentSong = songs.length - 1;
  }

  updatePlayer(currentSong);

  if (isPlaying) {
    playSong();
  }

});

/* =========================
   CLICK SONG CARD
========================= */

document.addEventListener("click", (e) => {

  const musicCard = e.target.closest(".music-card");

  if (musicCard) {

    const index = musicCard.dataset.index;

    if (index !== undefined) {

      updatePlayer(index);
      playSong();

    }
  }

});

/* =========================
   CLICK CHART ITEM
========================= */

document.addEventListener("click", (e) => {

  const chartItem = e.target.closest(".chart-item");

  if (chartItem) {

    const index = chartItem.dataset.index;

    updatePlayer(index);
    playSong();

  }

});

/* =========================
   PROGRESS BAR
========================= */

progressBar.addEventListener("click", (e) => {

  const width = progressBar.clientWidth;

  const clickX = e.offsetX;

  progress = (clickX / width) * 100;

  progressFill.style.width = `${progress}%`;

});

/* =========================
   AUTO PROGRESS ANIMATION
========================= */

setInterval(() => {

  if (isPlaying) {

    progress += 0.3;

    if (progress >= 100) {

      progress = 0;

      currentSong++;

      if (currentSong >= songs.length) {
        currentSong = 0;
      }

      updatePlayer(currentSong);

    }

    progressFill.style.width = `${progress}%`;
  }

}, 1000);

/* =========================
   VOLUME CONTROL
========================= */

volumeBar.addEventListener("click", (e) => {

  const width = volumeBar.clientWidth;

  const clickX = e.offsetX;

  volume = (clickX / width) * 100;

  volumeFill.style.width = `${volume}%`;

});

/* =========================
   LIKE BUTTON
========================= */

likeBtn.addEventListener("click", () => {

  likeBtn.classList.toggle("liked");

});

/* =========================
   MOBILE SIDEBAR
========================= */

hamburger.addEventListener("click", () => {

  sidebar.classList.toggle("open");

  sidebarOverlay.classList.toggle("visible");

});

sidebarOverlay.addEventListener("click", () => {

  sidebar.classList.remove("open");

  sidebarOverlay.classList.remove("visible");

});

/* =========================
   SEARCH FUNCTIONALITY
========================= */

topSearch.addEventListener("keyup", () => {

  const searchValue = topSearch.value.toLowerCase();

  const cards = document.querySelectorAll(".music-card");

  cards.forEach((card) => {

    const title =
      card.querySelector(".card-title").textContent.toLowerCase();

    const artist =
      card.querySelector(".card-sub").textContent.toLowerCase();

    if (
      title.includes(searchValue) ||
      artist.includes(searchValue)
    ) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }

  });

});

/* =========================
   CLEAR SEARCH
========================= */

clearSearch.addEventListener("click", () => {

  topSearch.value = "";

  const cards = document.querySelectorAll(".music-card");

  cards.forEach((card) => {
    card.style.display = "block";
  });

});

/* =========================
   TOPNAV SCROLL EFFECT
========================= */

window.addEventListener("scroll", () => {

  const topnav = document.getElementById("topnav");

  if (window.scrollY > 30) {
    topnav.classList.add("scrolled");
  } else {
    topnav.classList.remove("scrolled");
  }

});

/* =========================
   SHUFFLE BUTTON
========================= */

const shuffleBtn = document.getElementById("shuffleBtn");

shuffleBtn.addEventListener("click", () => {

  shuffleBtn.classList.toggle("active");

});

/* =========================
   REPEAT BUTTON
========================= */

const repeatBtn = document.getElementById("repeatBtn");

repeatBtn.addEventListener("click", () => {

  repeatBtn.classList.toggle("active");

});

/* =========================
   INITIAL PLAYER LOAD
========================= */

updatePlayer(currentSong);