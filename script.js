const $ = (id) => document.getElementById(id);
const openButton = $("openInvite"), intro = $("intro"), site = $("site");
openButton.addEventListener("click", async () => {
  intro.classList.add("exit");
  site.classList.remove("hidden");
  setTimeout(() => { intro.style.display = "none"; }, 850);

  try {
    await music.play();
    musicButton.textContent = "♫ Music: ON";
  } catch (error) {
    musicButton.textContent = "♫ Tap to Play Music";
  }
});
  // Browsers permit audio playback after this user gesture; audio is optional.
});
const weddingDate = new Date("2027-02-25T20:00:00+05:30").getTime();
function updateCountdown() {
  let diff = Math.max(0, weddingDate - Date.now());
  const days = Math.floor(diff / 86400000); diff %= 86400000;
  const hours = Math.floor(diff / 3600000); diff %= 3600000;
  const minutes = Math.floor(diff / 60000); diff %= 60000;
  const seconds = Math.floor(diff / 1000);
  $("days").textContent = days; $("hours").textContent = String(hours).padStart(2,"0");
  $("minutes").textContent = String(minutes).padStart(2,"0"); $("seconds").textContent = String(seconds).padStart(2,"0");
}
updateCountdown(); setInterval(updateCountdown, 1000);
const events = document.querySelectorAll(".event");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target);} }), {threshold:.15});
  events.forEach(e => observer.observe(e));
} else events.forEach(e => e.classList.add("visible"));
let gujarati = false;
$("langToggle").addEventListener("click", () => {
  gujarati = !gujarati;
  document.querySelectorAll("[data-en][data-gu]").forEach(el => el.textContent = gujarati ? el.dataset.gu : el.dataset.en);
  $("langToggle").textContent = gujarati ? "English" : "ગુજરાતી";
  document.documentElement.lang = gujarati ? "gu" : "en";
});
const music = $("bgMusic"), musicButton = $("musicToggle");
musicButton.addEventListener("click", async () => {
  if (music.paused) {
    try { await music.play(); musicButton.textContent = "♫ Music: On"; }
    catch { musicButton.textContent = "♫ Add music file"; alert("Add your licensed instrumental audio as assets/wedding-music.mp3, then redeploy."); }
  } else { music.pause(); musicButton.textContent = "♫ Music: Off"; }
});
