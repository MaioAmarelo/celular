// INICIALIZAÇÃO
const pageFlip = new St.PageFlip(
  document.getElementById("book"),
  {
    width: 660,
    height: 880,
    size: "stretch",
    minWidth: 300,
    maxWidth: 1400,
    minHeight: 400,
    maxHeight: 900,
    showCover: true,
    useMouseEvents: true,
    mobileScrollSupport: true
  }
);

pageFlip.loadFromHTML(document.querySelectorAll(".page"));


// ELEMENTOS
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const restartBtn = document.getElementById("restart");
const fullscreenBtn = document.getElementById("fullscreen");
const pageIndicator = document.getElementById("page-indicator");

const flipSound = document.getElementById("flipSound");
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("music-toggle");


// MÚSICA
let musicPlaying = true;
let musicStarted = false;

window.addEventListener("load", () => {
  bgMusic.volume = 0.6;

  bgMusic.play()
    .then(() => {
      musicStarted = true;
      musicPlaying = true;
      musicToggle.innerText = "🔊";
    })
    .catch(() => {
      musicStarted = false;
      musicPlaying = false;
    });
});

function startMusicOnInteraction() {
  if (!musicStarted) {
    bgMusic.play().then(() => {
      musicStarted = true;
      musicPlaying = true;
      musicToggle.innerText = "🔊";
    }).catch(() => {});
  }
}

document.addEventListener("click", startMusicOnInteraction, { once: true });
document.addEventListener("touchstart", startMusicOnInteraction, { once: true });

musicToggle.onclick = () => {

  if (!musicStarted) {
    startMusicOnInteraction();
    return;
  }

  if (musicPlaying) {
    bgMusic.pause();
    musicToggle.innerText = "🔇";
  } else {
    bgMusic.play();
    musicToggle.innerText = "🔊";
  }

  musicPlaying = !musicPlaying;
};


// CONTROLES
nextBtn.onclick = () => pageFlip.flipNext();
prevBtn.onclick = () => pageFlip.flipPrev();

restartBtn.onclick = () => pageFlip.flip(0);

fullscreenBtn.onclick = () => {
  const el = document.documentElement;

  if (!document.fullscreenElement) {
    el.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen();
  }
};


// SOM + INDICADOR
pageFlip.on("flip", (e) => {

  flipSound.currentTime = 0;
  flipSound.play().catch(() => {});

  pageIndicator.innerText = `Página ${e.data + 1} de 17`;

  if (!musicStarted) {
    startMusicOnInteraction();
  }
});


// SWIPE MOBILE
let startX = 0;

document.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
});

document.addEventListener("touchend", (e) => {
  let endX = e.changedTouches[0].clientX;

  if (startX - endX > 50) pageFlip.flipNext();
  if (endX - startX > 50) pageFlip.flipPrev();
});


// INICIAL
pageIndicator.innerText = "Página 1 de 17";


// RESIZE
window.addEventListener("resize", () => {
  pageFlip.update();
});