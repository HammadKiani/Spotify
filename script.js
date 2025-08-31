let currentSongIndex = 0;
let audioElement = new Audio(); // Create an Audio object
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let currentSongCover = document.getElementById('current-song-cover');
let currentSongTitle = document.getElementById('current-song-title');
let currentSongArtist = document.getElementById('current-song-artist');
let previousButton = document.getElementById('previous');
let nextButton = document.getElementById('next');
let currentTimeDisplay = document.getElementById('current-time');
let totalTimeDisplay = document.getElementById('total-time');
let songItems = Array.from(document.getElementsByClassName('song-item')); // Get all song items
let playIcons = Array.from(document.getElementsByClassName('play-icon'));

let songs = [
    {songName: "Warriyo - Mortals [NCS Release]", filePath: "songs/1.mp3", coverPath: "covers/1.jpg", duration: "3:50"},
    {songName: "Cielo - Huma-Huma", filePath: "songs/2.mp3", coverPath: "covers/2.jpg", duration: "3:09"},
    {songName: "DEAF KEV - Invincible [NCS Release]", filePath: "songs/3.mp3", coverPath: "covers/3.jpg", duration: "4:33"},
    {songName: "Different Heaven & EH!DE - My Heart [NCS Release]", filePath: "songs/4.mp3", coverPath: "covers/4.jpg", duration: "4:27"},
    {songName: "Janji-Heroes-Tonight-feat-Johnning-NCS-Release", filePath: "songs/5.mp3", coverPath: "covers/5.jpg", duration: "3:28"},
];

// Update song details in the main content and now-playing bar
const updateSongDetails = (index) => {
    currentSongTitle.innerText = songs[index].songName;
    currentSongArtist.innerText = "Artist Name"; // You might want to add artist to song object
    currentSongCover.src = songs[index].coverPath;

    // Update individual song item details if needed (for initial load)
    songItems.forEach((element, i) => {
        element.getElementsByTagName('img')[0].src = songs[i].coverPath;
        element.getElementsByClassName('song-info')[0].getElementsByTagName('h4')[0].innerText = songs[i].songName;
        element.getElementsByClassName('song-duration')[0].innerText = songs[i].duration;
    });
};

// Function to play a song
const playSong = (index) => {
    audioElement.src = songs[index].filePath;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');
    updateSongDetails(index);
    currentSongIndex = index;
    makeAllPlays();
    songItems[index].classList.add('playing');
    songItems[index].querySelector('.play-icon').classList.remove('fa-play');
    songItems[index].querySelector('.play-icon').classList.add('fa-pause');
};

// Function to pause a song
const pauseSong = () => {
    audioElement.pause();
    masterPlay.classList.remove('fa-pause-circle');
    masterPlay.classList.add('fa-play-circle');
    makeAllPlays();
};

// Handle Master Play/Pause
masterPlay.addEventListener('click', () => {
    if (audioElement.paused || audioElement.currentTime <= 0) {
        playSong(currentSongIndex);
    } else {
        pauseSong();
    }
});

// Listen for timeupdate event on the audio element
audioElement.addEventListener('timeupdate', () => {
    // Update Seekbar
    progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
    myProgressBar.value = progress;

    // Update current time display
    let minutes = Math.floor(audioElement.currentTime / 60);
    let seconds = Math.floor(audioElement.currentTime % 60);
    currentTimeDisplay.innerText = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

    // Update total time display (only once when duration is known)
    if (!isNaN(audioElement.duration) && totalTimeDisplay.innerText === "0:00") {
        let totalMinutes = Math.floor(audioElement.duration / 60);
        let totalSeconds = Math.floor(audioElement.duration % 60);
        totalTimeDisplay.innerText = `${totalMinutes}:${totalSeconds < 10 ? '0' : ''}${totalSeconds}`;
    }
});

// Seek with progress bar
myProgressBar.addEventListener('change', () => {
    audioElement.currentTime = myProgressBar.value * audioElement.duration / 100;
});

// Function to reset all play icons to "play"
const makeAllPlays = () => {
    playIcons.forEach((element) => {
        element.classList.remove('fa-pause');
        element.classList.add('fa-play');
    });
    songItems.forEach((element) => {
        element.classList.remove('playing');
    });
};

// Handle individual song play buttons
songItems.forEach((element, i) => {
    element.addEventListener('click', () => {
        if (currentSongIndex === i && !audioElement.paused) {
            pauseSong();
        } else {
            playSong(i);
        }
    });
});

// Handle Previous button
previousButton.addEventListener('click', () => {
    if (currentSongIndex <= 0) {
        currentSongIndex = songs.length - 1;
    } else {
        currentSongIndex -= 1;
    }
    playSong(currentSongIndex);
});

// Handle Next button
nextButton.addEventListener('click', () => {
    if (currentSongIndex >= songs.length - 1) {
        currentSongIndex = 0;
    } else {
        currentSongIndex += 1;
    }
    playSong(currentSongIndex);
});

// Autoplay next song when current song ends
audioElement.addEventListener('ended', () => {
    if (currentSongIndex >= songs.length - 1) {
        currentSongIndex = 0; // Loop back to the first song
    } else {
        currentSongIndex += 1;
    }
    playSong(currentSongIndex);
});

// Initialize the first song details
updateSongDetails(currentSongIndex);
audioElement.src = songs[currentSongIndex].filePath; // Set initial audio source