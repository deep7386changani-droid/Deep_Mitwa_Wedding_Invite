const $ = (id) => document.getElementById(id);

const openButton = $("openInvite");
const intro = $("intro");
const site = $("site");
const music = $("bgMusic");
const musicButton = $("musicToggle");

// OPEN INVITATION + START MUSIC
if (openButton) {
  openButton.addEventListener("click", async () => {

    // Open the invitation first
    if (intro) intro.classList.add("exit");
    if (site) site.classList.remove("hidden");

    setTimeout(() => {
      if (intro) intro.style.display = "none";
    }, 850);

    // Start background music
    if (music) {
      try {
        await music.play();
        if (musicButton) musicButton.textContent = "♫ Music: ON";
      } catch (error) {
        if (musicButton) musicButton.textContent = "♫ Tap to Play Music";
        console.log("Music could not start:", error);
      }
    }
  });
}

// COUNTDOWN
const weddingDate = new Date("2027-02-25T20:00:00+05:30").getTime();

function updateCountdown() {
  let diff = Math.max(0, weddingDate - Date.now());

  const days = Math.floor(diff / 86400000);
  diff %= 86400000;

  const hours = Math.floor(diff / 3600000);
  diff %= 3600000;

  const minutes = Math.floor(diff / 60000);
  diff %= 60000;

  const seconds = Math.floor(diff / 1000);

  $("days").textContent = days;
  $("hours").textContent = String(hours).padStart(2, "0");
  $("minutes").textContent = String(minutes).padStart(2, "0");
  $("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// EVENT ANIMATIONS
const events = document.querySelectorAll(".event");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });

  events.forEach(e => observer.observe(e));
} else {
  events.forEach(e => e.classList.add("visible"));
}

// GUJARATI / ENGLISH LANGUAGE TOGGLE
let gujarati = false;

const langButton = $("langToggle");

if (langButton) {
  langButton.addEventListener("click", () => {
    gujarati = !gujarati;

    document.querySelectorAll("[data-en][data-gu]").forEach(el => {
      el.textContent = gujarati ? el.dataset.gu : el.dataset.en;
    });

    langButton.textContent = gujarati ? "English" : "ગુજરાતી";
    document.documentElement.lang = gujarati ? "gu" : "en";
  });
}

// MUSIC ON / OFF BUTTON
if (musicButton && music) {
  musicButton.addEventListener("click", async () => {
    if (music.paused) {
      try {
        await music.play();
        musicButton.textContent = "♫ Music: ON";
      } catch (error) {
        musicButton.textContent = "♫ Music unavailable";
        console.log("Music error:", error);
      }
    } else {
      music.pause();
      musicButton.textContent = "♫ Music: OFF";
    }
  });
}
