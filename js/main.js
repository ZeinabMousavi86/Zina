const btn = document.getElementById("menuBtn");
const menu = document.getElementById("mobileMenu");
const overlay = document.getElementById("overlay");
const header = document.getElementById("header");

/* mobile menu toggle */
function toggleMenu() {
    menu.classList.toggle("translate-x-full");
    overlay.classList.toggle("opacity-0");
    overlay.classList.toggle("invisible");
    btn.classList.toggle("active");
    document.body.classList.toggle("overflow-hidden");
}

btn.addEventListener("click", toggleMenu);
overlay.addEventListener("click", toggleMenu);





document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (!target) return;

        window.scrollTo({

            top: target.offsetTop,
            behavior: "smooth"

        });

    });

});






// Playlist
const playlist = [
    {
        title: "Sepideh",
        artist: "Vigen",
        src: "assets/music/music1.mp3"
    },
    {
        title: "Setare Mord",
        artist: "Vigen",
        src: "assets/music/music2.mp3"
    },
    {
        title: "Shekoofeha",
        artist: "Vigen",
        src: "assets/music/music3.mp3"
    },
];

// Audio
const audio = new Audio();

// Variables
let currentSong = 0;
let isPlaying = false;

// Elements
const musicTitle = document.getElementById("musicTitle");
const playPauseBtn = document.getElementById("playPauseBtn");
const playIcon = document.getElementById("playIcon");
const pauseIcon = document.getElementById("pauseIcon");

const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

const btn2 = document.getElementById("musicBtn");
const player = document.getElementById("musicPlayer");
const content = document.getElementById("musicContent");

const progressBar = document.getElementById("progressBar");

const playlistBtn = document.getElementById("playlistBtn");
const playlistPanel = document.getElementById("playlistPanel");
const playlistContainer = document.getElementById("playlistContainer");







function loadSong(index) {

    audio.src = playlist[index].src;

    document.getElementById("musicTitle").textContent =
        playlist[index].title;

    progressBar.value = 0;
}

function playSong() {

    audio.play();

    isPlaying = true;

    playIcon.classList.add("hidden");
    pauseIcon.classList.remove("hidden");

}


function pauseSong() {

    audio.pause();

    isPlaying = false;

    pauseIcon.classList.add("hidden");
    playIcon.classList.remove("hidden");

}

function nextSong() {

    fadeOut(() => {

        currentSong++;

        if (currentSong >= playlist.length) {
            currentSong = 0;
        }

        loadSong(currentSong);

        playSong();

        fadeIn();

    });

}

function prevSong() {

    fadeOut(() => {

        currentSong--;

        if (currentSong < 0) {
            currentSong = playlist.length - 1;
        }

        loadSong(currentSong);

        playSong();

        fadeIn();

    });

}

function fadeOut(callback) {

    const fade = setInterval(() => {

        if (audio.volume > 0.05) {

            audio.volume -= 0.05;

        } else {

            audio.volume = 0;

            clearInterval(fade);

            callback();

        }

    }, 20);

}

function fadeIn() {

    audio.volume = 0;

    const fade = setInterval(() => {

        if (audio.volume < 0.95) {

            audio.volume += 0.05;

        } else {

            audio.volume = 1;

            clearInterval(fade);

        }

    }, 20);

}

function selectSong(index) {

    currentSong = index;

    loadSong(currentSong);

    playSong();

}



function renderPlaylist() {

    playlistContainer.innerHTML = "";

    playlist.forEach((song, index) => {

        const item = document.createElement("div");

        item.className =
            "flex items-center gap-4 cursor-pointer hover:bg-white/5 rounded-3xl p-4 transition";

        item.innerHTML = `
            <img src="assets/icon/music.png" class="w-9">

            <div>
                <p class="text-white text-light">${song.title}</p>
                <p class="text-gray-300 text-sm text-thin">${song.artist}</p>
            </div>
        `;

        item.addEventListener("click", () => {

            currentSong = index;

            loadSong(currentSong);

            playSong();

        });

        playlistContainer.appendChild(item);

    });

}

function togglePlaylist() {

    const isHidden = playlistPanel.classList.contains("invisible");

    if (isHidden) {

        playlistPanel.classList.remove("invisible");

        requestAnimationFrame(() => {

            playlistPanel.classList.remove("opacity-0");
            playlistPanel.classList.remove("scale-95");
            playlistPanel.classList.remove("translate-y-4");

        });

    } else {

        closePlaylist();

    }

}

function closePlaylist() {

    playlistPanel.classList.add("opacity-0");
    playlistPanel.classList.add("scale-95");
    playlistPanel.classList.add("translate-y-4");

    setTimeout(() => {

        playlistPanel.classList.add("invisible");

    }, 300);

}


renderPlaylist();

loadSong(currentSong);

playPauseBtn.addEventListener("click", () => {

    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }

});


nextBtn.addEventListener("click", nextSong);

prevBtn.addEventListener("click", prevSong);

audio.addEventListener("ended", () => {

    nextSong();

});

audio.addEventListener("timeupdate", () => {

    if (!audio.duration) return;

    progressBar.value = (audio.currentTime / audio.duration) * 100;

});

progressBar.addEventListener("input", () => {

    if (!audio.duration) return;

    audio.currentTime =
        (progressBar.value / 100) * audio.duration;

});

playlistBtn.addEventListener("click", togglePlaylist);



btn2.onclick = () => {
    const isClosed = player.classList.contains("w-0");

    player.classList.toggle("w-0");
    player.classList.toggle("w-[275px]");
    player.classList.toggle("lg:w-[400px]");
    player.classList.toggle("opacity-0");

    if (isClosed) {
        setTimeout(() => {
            content.classList.remove("opacity-0");
        }, 250);
    } else {
        content.classList.add("opacity-0");
        closePlaylist();
    
    }
};





















