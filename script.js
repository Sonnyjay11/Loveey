// Christmas website interactions — easy to extend.
const snow = document.getElementById("snow");
const letter = document.getElementById("letter");
const openLetter = document.getElementById("openLetter");
const giftButton = document.getElementById("giftButton");
const giftReveal = document.getElementById("giftReveal");
const backTop = document.getElementById("backTop");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
const christmasSong = document.getElementById("christmasSong");

// Gentle snowfall. Change 24 to adjust the initial number of flakes.
function makeSnowflake() {
  const flake = document.createElement("span");
  flake.className = "flake";
  flake.textContent = Math.random() > 0.7 ? "✧" : "·";
  flake.style.left = `${Math.random() * 100}%`;
  flake.style.fontSize = `${7 + Math.random() * 9}px`;
  flake.style.opacity = `${0.25 + Math.random() * 0.65}`;
  flake.style.setProperty("--drift", `${(Math.random() - 0.5) * 130}px`);
  const duration = 8 + Math.random() * 9;
  flake.style.animationDuration = `${duration}s`;
  snow.appendChild(flake);
  window.setTimeout(() => flake.remove(), duration * 1000);
}
for (let i = 0; i < 24; i++) window.setTimeout(makeSnowflake, i * 220);
window.setInterval(makeSnowflake, 450);

openLetter.addEventListener("click", () => letter.scrollIntoView({behavior:"smooth",block:"center"}));
giftButton.addEventListener("click", () => {
  const opened = giftButton.classList.toggle("open");
  giftReveal.classList.toggle("show", opened);
  giftButton.setAttribute("aria-label", opened ? "Close your Christmas gift" : "Open your Christmas gift");
});

// Optional: place your own permitted audio file beside index.html as christmas-song.mp3.
musicToggle.addEventListener("click", async () => {
  if (christmasSong.paused) {
    try {
      await christmasSong.play();
      musicToggle.classList.add("playing");
      musicToggle.setAttribute("aria-pressed","true");
      musicLabel.textContent = "Playing a little music";
    } catch (error) { musicLabel.textContent = "Add christmas-song.mp3"; }
  } else {
    christmasSong.pause();
    musicToggle.classList.remove("playing");
    musicToggle.setAttribute("aria-pressed","false");
    musicLabel.textContent = "A little music";
  }
});
backTop.addEventListener("click", () => window.scrollTo({top:0,behavior:"smooth"}));
