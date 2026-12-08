
const photos = document.querySelectorAll(".photo");

const isTouchDevice =
    window.matchMedia("(hover: none)").matches;

if (!isTouchDevice) {

    photos.forEach((photo) => {

        photo.addEventListener("mousemove", (event) => {

            const rect = photo.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (centerY - y) / 20;
            const rotateY = (x - centerX) / 20;

            photo.style.transform =
                `scale(1.08) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

        });

        photo.addEventListener("mouseleave", () => {

            photo.style.transform = "";

        });

    });

}


const music = document.getElementById("music");
const playButton = document.getElementById("playButton");
const progressBar = document.getElementById("progressBar");

const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");

// Formatar o tempo em minutos e segundos
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

// Reproduzir ou pausar
playButton.addEventListener("click", () => {

    if (music.paused) {
        music.play();
        playButton.textContent = "Ⅱ";
    } else {
        music.pause();
        playButton.textContent = "▶";
    }

});

// Atualizar barra de progresso
music.addEventListener("timeupdate", () => {

    if (!music.duration) return;

    const progress = (music.currentTime / music.duration) * 100;

    progressBar.value = progress;

    currentTime.textContent = formatTime(music.currentTime);

});

// Carregar duração da música
music.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(music.duration);
});

// Avançar ou retroceder pela barra
progressBar.addEventListener("input", () => {

    if (!music.duration) return;

    music.currentTime = (progressBar.value / 100) * music.duration;

});

// Quando a música terminar
music.addEventListener("ended", () => {
    playButton.textContent = "▶";
    progressBar.value = 0;
});
