const surpriseButton = document.querySelector("#surpriseButton");
const hiddenMessage = document.querySelector("#hiddenMessage");

surpriseButton.addEventListener("click", () => {
  hiddenMessage.classList.toggle("show");
  const isOpen = hiddenMessage.classList.contains("show");
  surpriseButton.textContent = isOpen ? "Tutup dulu ♡" : "Buka kejutanmu ♡";
  if (isOpen) createHearts(18);
});

function createHearts(amount) {
  for (let i = 0; i < amount; i++) {
    const heart = document.createElement("span");
    heart.textContent = Math.random() > .5 ? "♡" : "♥";
    heart.className = "falling-heart";
    heart.style.cssText = `
      position:fixed;left:${Math.random() * 100}vw;top:-25px;
      z-index:20;pointer-events:none;color:#e9a9c2;
      font-size:${12 + Math.random() * 20}px;
      animation:heart-fall ${3 + Math.random() * 3}s linear forwards;
    `;
    document.body.appendChild(heart);
    heart.addEventListener("animationend", () => heart.remove());
  }
}

const style = document.createElement("style");
style.textContent = "@keyframes heart-fall{to{transform:translateY(110vh) rotate(260deg);opacity:0}}";
document.head.appendChild(style);

// Musik: taruh file musik milikmu sendiri di assets/music.mp3.
const music = document.querySelector("#bgMusic");
const musicToggle = document.querySelector("#musicToggle");
const musicLabel = document.querySelector("#musicLabel");
music.src = "assets/music.mp3";
musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicLabel.textContent = "playing";
    } catch {
      musicLabel.textContent = "add music";
    }
  } else {
    music.pause();
    musicLabel.textContent = "music";
  }
});
