
const $ = (id) => document.getElementById(id);

// MAIN ELEMENTS
const openButton = $("openInvite");
const intro = $("intro");
const site = $("site");
const music = $("bgMusic");
const musicButton = $("musicToggle");
const languageButton = $("langToggle");

let musicPlaying = false;
let currentLanguage = "en";

// OPEN INVITATION
openButton.addEventListener("click", () => {

  intro.classList.add("exit");
  site.classList.remove("hidden");

  setTimeout(() => {
    intro.style.display = "none";
  }, 850);

  // Start music after user's click
  music.play()
    .then(() => {
      musicPlaying = true;
      updateMusicButton();
    })
    .catch(() => {
      musicPlaying = false;
      updateMusicButton();
    });

  // Start timeline animations
  observeEvents();

  // Update countdown
  updateCountdown();
});


// MUSIC BUTTON
function updateMusicButton() {
  musicButton.textContent = musicPlaying
    ? "♫ Music: ON"
    : "♫ Music: OFF";
}

musicButton.addEventListener("click", () => {

  if (musicPlaying) {
    music.pause();
    musicPlaying = false;
    updateMusicButton();
  } else {

    music.play()
      .then(() => {
        musicPlaying = true;
        updateMusicButton();
      })
      .catch(() => {
        musicButton.textContent = "♫ Tap to Play Music";
      });

  }

});


// COUNTDOWN
function updateCountdown() {

  const weddingDate = new Date(
    "2027-02-25T20:00:00+05:30"
  ).getTime();

  function calculate() {

    const now = Date.now();
    const difference = weddingDate - now;

    if (difference <= 0) {
      $("countdown").innerHTML =
        "<h3>Our Wedding Celebration Has Begun!</h3>";
      return;
    }

    const days = Math.floor(
      difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
      (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
      (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
      (difference / 1000) % 60
    );

    $("days").textContent = String(days).padStart(2, "0");
    $("hours").textContent = String(hours).padStart(2, "0");
    $("minutes").textContent = String(minutes).padStart(2, "0");
    $("seconds").textContent = String(seconds).padStart(2, "0");
  }

  calculate();

  if (!window.countdownInterval) {
    window.countdownInterval = setInterval(calculate, 1000);
  }
}


// ANIMATED EVENT TIMELINE
function observeEvents() {

  const events = document.querySelectorAll(".event");

  if (!("IntersectionObserver" in window)) {
    events.forEach(event => event.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }

      });

    },
    { threshold: 0.15 }
  );

  events.forEach(event => observer.observe(event));
}


// LANGUAGE SWITCH
const translations = {

  gu: {
    "Home": "હોમ",
    "Couple": "પરિચય",
    "Events": "પ્રસંગો",
    "Gallery": "ગેલેરી",
    "Venue": "સ્થળ",

    "THE BEGINNING OF FOREVER": "એક નવી શરૂઆત",
    "Two Families, One Celebration": "બે પરિવાર, એક ઉજવણી",
    "DIVINE BLESSINGS": "દિવ્ય આશીર્વાદ",
    "Under Divine Grace": "દિવ્ય કૃપા હેઠળ",
    "THE BIG DAY IS APPROACHING": "શુભ દિવસ નજીક આવી રહ્યો છે",
    "Counting Every Moment": "દરેક ક્ષણની આતુરતા",
    "SAVE THE DATES": "તારીખ યાદ રાખજો",
    "Wedding Celebrations": "લગ્ન પ્રસંગો",
    "OUR MEMORIES": "અમારી યાદો",
    "A Glimpse of Togetherness": "સાથે વિતાવેલી પળો",
    "JOIN US AT": "આવો પધારો",
    "The Wedding Venue": "લગ્ન સ્થળ",
    "YOUR PRESENCE IS OUR GIFT": "તમારી ઉપસ્થિતિ અમારું સૌભાગ્ય",
    "We Await Your Blessings": "આપના આશીર્વાદની અપેક્ષા",
    "Engagement Function": "સગાઈ પ્રસંગ",
    "Mandap Ropan": "મંડપ રોપણ",
    "Dandiya Raas": "રાસ ગરબા",
    "Wedding Dinner": "લગ્ન ભોજન",
    "Wedding Ceremony": "શુભ લગ્ન",
    "Explore Invitation": "આમંત્રણ જુઓ",
    "Get Directions ↗": "રસ્તો જુઓ ↗",
    "Confirm Your Presence": "તમારી હાજરી જણાવો"
  }

};


// Translate selected text elements
function translatePage() {

  const elements = document.querySelectorAll(
    "h2, h3, .eyebrow, .event h3, .event p, .gold-button, .nav-links a"
  );

  elements.forEach(element => {

    if (!element.dataset.originalText) {
      element.dataset.originalText = element.textContent.trim();
    }

    const original = element.dataset.originalText;

    if (currentLanguage === "gu") {
      element.textContent =
        translations.gu[original] || original;
    } else {
      element.textContent = original;
    }

  });

  languageButton.textContent =
    currentLanguage === "en" ? "ગુજરાતી" : "English";

}


languageButton.addEventListener("click", () => {

  currentLanguage =
    currentLanguage === "en" ? "gu" : "en";

  translatePage();

});


// INITIAL SETTINGS
updateMusicButton();
