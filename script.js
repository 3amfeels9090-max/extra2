document.addEventListener("DOMContentLoaded", () => {
    const music = document.getElementById("bgMusic");
    const playBtn = document.getElementById("playBtn");
    const progressBar = document.getElementById("progressBar");
    const currentTimeEl = document.getElementById("currentTime");
    const remainingTimeEl = document.getElementById("remainingTime");
    const triggerBtn = document.getElementById("triggerBtn");
    const musicPlayer = document.getElementById("musicPlayer");
    const playingIcon = document.querySelector(".playing-icon");

    const playIconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`;
    const pauseIconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>`;

    const formatTime = (time) => {
        if (isNaN(time)) return "0:00";
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    };

    triggerBtn.addEventListener("click", () => {
        musicPlayer.classList.add("show");
        triggerBtn.style.display = "none";

        music.currentTime = 0; // start fresh
        music.muted = false;

        music.play().then(() => {
            updatePlayPauseButton(true);
        }).catch(e => console.log("Audio play failed:", e));
    });

    playBtn.addEventListener("click", () => {
        if (music.paused) {
            music.play();
            updatePlayPauseButton(true);
        } else {
            music.pause();
            updatePlayPauseButton(false);
        }
    });

    function updatePlayPauseButton(isPlaying) {
        if (isPlaying) {
            playBtn.innerHTML = pauseIconSvg;
            playBtn.classList.add("playing");
            playingIcon.classList.add("active");
        } else {
            playBtn.innerHTML = playIconSvg;
            playBtn.classList.remove("playing");
            playingIcon.classList.remove("active");
        }
    }

    const updateProgressUI = (current, duration) => {
        if (!duration) return;

        const progressPercent = (current / duration) * 100;
        progressBar.value = current;
        progressBar.max = duration;
        progressBar.style.setProperty('--progress', `${progressPercent}%`);

        currentTimeEl.textContent = formatTime(current);
        remainingTimeEl.textContent = `-${formatTime(duration - current)}`;
    };

    music.addEventListener("timeupdate", () => {
        updateProgressUI(music.currentTime, music.duration);
    });

    progressBar.addEventListener("input", (e) => {
        const duration = music.duration;
        if (!duration) return;

        const value = e.target.value;
        const progressPercent = (value / duration) * 100;
        progressBar.style.setProperty('--progress', `${progressPercent}%`);

        currentTimeEl.textContent = formatTime(value);
        remainingTimeEl.textContent = `-${formatTime(duration - value)}`;
    });

    progressBar.addEventListener("change", (e) => {
        music.currentTime = e.target.value;
    });

    music.addEventListener("loadedmetadata", () => {
        progressBar.max = music.duration;
        remainingTimeEl.textContent = `-${formatTime(music.duration)}`;
    });

    music.addEventListener("ended", () => {
        updatePlayPauseButton(false);
    });
});