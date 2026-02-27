// ================= WELCOME VOICE =================
window.addEventListener("load", function () {
    const msg = new SpeechSynthesisUtterance("Welcome to my portfolio");
    msg.rate = 1;
    msg.pitch = 1;
    speechSynthesis.speak(msg);
});


// ================= PAGE NAVIGATION =================
function showPage(id) {
    const pages = document.querySelectorAll(".page");
    pages.forEach(p => p.classList.remove("active"));

    const activePage = document.getElementById(id);
    if (activePage) {
        activePage.classList.add("active");
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
}

function goHome() { showPage("home"); }
function goAbout() { showPage("about"); }
function goProjects() { showPage("projects"); }
function goNormal() { showPage("normal"); }
function goHigh() { showPage("high"); }
function goContact() { showPage("contact"); }


// ================= PROFESSIONAL VIDEO PLAYER SYSTEM =================
document.addEventListener("DOMContentLoaded", function () {

    const players = document.querySelectorAll(".video-wrapper");

    players.forEach((wrapper) => {

        const video = wrapper.querySelector("video");
        const playBtn = wrapper.querySelector(".play-btn");
        const progress = wrapper.querySelector(".progress");
        const volume = wrapper.querySelector(".volume");
        const timeDisplay = wrapper.querySelector(".time");

        if (!video || !playBtn || !progress || !volume) return;

        // AUTO PAUSE OTHER VIDEOS
        video.addEventListener("play", function () {
            document.querySelectorAll(".video-wrapper video").forEach((v) => {
                if (v !== video) {
                    v.pause();
                    const btn = v.closest(".video-wrapper")?.querySelector(".play-btn");
                    if (btn) btn.innerHTML = "▶";
                }
            });
            playBtn.innerHTML = "❚❚";
        });

        // PLAY / PAUSE BUTTON
        playBtn.addEventListener("click", () => {
            if (video.paused) {
                video.play();
            } else {
                video.pause();
                playBtn.innerHTML = "▶";
            }
        });

        // RESET BUTTON WHEN ENDED
        video.addEventListener("ended", () => {
            playBtn.innerHTML = "▶";
        });

        // UPDATE PROGRESS + TIME
        video.addEventListener("timeupdate", () => {
            if (!video.duration) return;

            progress.value = (video.currentTime / video.duration) * 100;

            if (timeDisplay) {
                const minutes = Math.floor(video.currentTime / 60);
                let seconds = Math.floor(video.currentTime % 60);
                if (seconds < 10) seconds = "0" + seconds;
                timeDisplay.innerText = minutes + ":" + seconds;
            }
        });

        // SEEK FUNCTION
        progress.addEventListener("input", () => {
            if (video.duration) {
                video.currentTime = (progress.value / 100) * video.duration;
            }
        });

        // VOLUME CONTROL
        volume.addEventListener("input", () => {
            video.volume = volume.value;
        });

    });

});