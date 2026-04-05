/* =========================
   DOM ELEMENTS
========================= */
const overlay = document.getElementById("overlay");
const bgm = document.getElementById("bgm");
const startBtn = document.getElementById("startBtn");
const startScreen = document.getElementById("startScreen");
const intro = document.getElementById("intro");
const mainContent = document.getElementById("mainContent");

/* Cards */
const wishCard = document.getElementById("wishCard");
const giftCard = document.getElementById("giftCard");
const partyCard = document.getElementById("partyCard");
const shareCard = document.getElementById("shareCard");
const gameCard = document.getElementById("gameCard");
const rizzCard = document.getElementById("rizzCard");

/* Popups */
const wishPopup = document.getElementById("wishPopup");
const giftPopup = document.getElementById("giftPopup");
const partyPopup = document.getElementById("partyPopup");
const sharePopup = document.getElementById("sharePopup");
const gamePopup = document.getElementById("gamePopup");
const rizzPopup = document.getElementById("rizzPopup");
const musicPopup = document.getElementById("musicPopup");

const allPopups = [wishPopup, giftPopup, partyPopup, sharePopup, gamePopup, rizzPopup, musicPopup];

/* =========================
   PARTICLES
========================= */
tsParticles.load("particles-bg", {
  particles: {
    number: { value: 80, density: { enable: true, area: 800 } },
    color: { value: "#ff2b2b" },
    links: { enable: true, color: "#ff2b2b", distance: 150 },
    move: { enable: true, speed: 1 },
    size: { value: { min: 1, max: 4 } },
    opacity: { value: 0.6 }
  },
  interactivity: {
    events: {
      onHover: { enable: true, mode: "repulse" },
      onClick: { enable: true, mode: "push" }
    },
    modes: {
      repulse: { distance: 120 },
      push: { quantity: 4 }
    }
  },
  responsive: [
    {
      maxWidth: 768,
      options: {
        particles: {
          number: { value: 40 }
        }
      }
    },
    {
      maxWidth: 480,
      options: {
        particles: {
          number: { value: 25 }
        }
      }
    }
  ]
});

/* =========================
   START FLOW
========================= */
startBtn.onclick = function () {
  startScreen.style.display = "none";
  intro.style.display = "flex";

  bgm.play().catch(() => {});

  setTimeout(() => {
    bgm.pause();
    bgm.currentTime = 0;
  }, 10000);

  setTimeout(() => {
    intro.style.display = "none";
    mainContent.style.display = "block";
    sideConfetti();
  }, 6000);
};

/* =========================
   POPUP HELPERS
========================= */
function openPopup(popup) {
  popup.style.display = "block";
  overlay.classList.add("show");
  setTimeout(() => popup.classList.add("show-popup"), 10);
}

function closePopup(popup) {
  popup.classList.remove("show-popup");
  overlay.classList.remove("show");
  setTimeout(() => {
    popup.style.display = "none";
  }, 300);
}

overlay.addEventListener("click", () => {
  allPopups.forEach(p => {
    if (p.style.display === "block") {
      closePopup(p);
    }
  });
});

/* =========================
   CARD ACTIONS
========================= */
wishCard.onclick = () => openPopup(wishPopup);
giftCard.onclick = () => openPopup(giftPopup);
shareCard.onclick = () => openPopup(sharePopup);

function closeWish() { closePopup(wishPopup); }
function closeGift() { closePopup(giftPopup); }
function closeShare() { closePopup(sharePopup); }

/* =========================
   PARTY
========================= */
const partyVideo = document.getElementById("partyVideo");

partyCard.onclick = function () {
  openPopup(partyPopup);
  partyVideo.src = "vid.mp4";
  partyVideo.load();
  partyVideo.play();
};

function closeParty() {
  partyVideo.pause();
  partyVideo.currentTime = 0;
  closePopup(partyPopup);
}
partyVideo.addEventListener("ended", closeParty);

/* =========================
   COUNTDOWN
========================= */
let countdownEl = document.getElementById("countdown");
let targetDate = new Date("March 19, 2027 00:00:00").getTime();

function updateCountdown() {
  let now = new Date().getTime();
  let gap = targetDate - now;

  if (gap <= 0) {
    countdownEl.innerHTML = "🎉 It's Today! 🎉";
    return;
  }

  let d = Math.floor(gap / (1000 * 60 * 60 * 24));
  let h = Math.floor((gap % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  let m = Math.floor((gap % (1000 * 60 * 60)) / (1000 * 60));
  let s = Math.floor((gap % (1000 * 60)) / 1000);

  countdownEl.innerHTML = `⏳ ${d} Days ${h}h ${m}m ${s}s left`;
}
setInterval(updateCountdown, 1000);
updateCountdown();

/* =========================
   SHARE
========================= */
let pageURL = window.location.href;

function shareWhatsApp() {
  let text = "🎉 Check out this amazing birthday page! 🎂👇\n" + pageURL;
  let url = "https://wa.me/?text=" + encodeURIComponent(text);
  window.open(url, "_blank");
}

function copyLink() {
  navigator.clipboard.writeText(pageURL);
  document.getElementById("copyMsg").innerText = "✅ Link Copied!";
}

function nativeShare() {
  if (navigator.share) {
    navigator.share({
      title: "Birthday Celebration 🎉",
      text: "Check out this awesome birthday page!",
      url: pageURL
    });
  } else {
    alert("Sharing not supported on this device");
  }
}

/* =========================
   CHATBOT
========================= */
let chatToggle = document.getElementById("chatToggle");
let chatbot = document.getElementById("chatbot");

chatToggle.onclick = function () {
  chatbot.style.display = chatbot.style.display === "block" ? "none" : "block";
};

function quickReply(type) {
  let chatBody = document.getElementById("chatBody");
  let userText = "";
  let reply = "";

  if (type === "birthday") {
    userText = "🎂 Birthday?";
    reply = "7th April 🎉";
  } else if (type === "age") {
    userText = "🎈 Age?";
    reply = "Old enough to deserve cake 😎";
  } else if (type === "hobby") {
    userText = "🎮 Hobbies?";
    reply = "Music, fun, vibes and making memories ✨";
  } else if (type === "gift") {
    userText = "🎁 Gift idea?";
    reply = "Check the gift section 🎁";
  }

  chatBody.innerHTML += `<div class="user-msg">${userText}</div>`;

  let typingDiv = document.createElement("div");
  typingDiv.className = "typing";
  typingDiv.innerText = "🤖 Typing";
  chatBody.appendChild(typingDiv);

  chatBody.scrollTop = chatBody.scrollHeight;

  setTimeout(() => {
    typingDiv.remove();
    chatBody.innerHTML += `<div class="bot-msg">🤖 ${reply}</div>`;
    chatBody.scrollTop = chatBody.scrollHeight;
  }, 1200);
}

/* =========================
   CONFETTI
========================= */
function sideConfetti() {
  for (let i = 0; i < 3; i++) {
    setTimeout(() => {
      confetti({
        particleCount: 250,
        angle: 60,
        spread: 90,
        origin: { x: 0 }
      });

      confetti({
        particleCount: 250,
        angle: 120,
        spread: 90,
        origin: { x: 1 }
      });
    }, i * 300);
  }
}

/* =========================
   GAME
========================= */
let gameStart = document.getElementById("gameStart");
let gameScreen = document.getElementById("gameScreen");
let gameEnd = document.getElementById("gameEnd");
let gameArea = document.getElementById("gameArea");

let scoreEl = document.getElementById("score");
let timeEl = document.getElementById("timeLeft");
let finalScoreEl = document.getElementById("finalScore");
let leaderboardEl = document.getElementById("leaderboard");

let score = 0;
let timeLeft = 40;
let gameInterval, timerInterval;
let spawnSpeed = 800;

gameCard.onclick = () => {
  openPopup(gamePopup);
  gameStart.style.display = "block";
  gameScreen.style.display = "none";
  gameEnd.style.display = "none";
};

function startGameUI() {
  gameStart.style.display = "none";
  gameScreen.style.display = "block";

  score = 0;
  timeLeft = 40;
  spawnSpeed = 800;

  scoreEl.innerText = score;
  timeEl.innerText = timeLeft;
  gameArea.innerHTML = "";

  gameInterval = setInterval(createObject, spawnSpeed);

  timerInterval = setInterval(() => {
    timeLeft--;
    timeEl.innerText = timeLeft;

    if (timeLeft % 5 === 0 && spawnSpeed > 300) {
      spawnSpeed -= 100;
      clearInterval(gameInterval);
      gameInterval = setInterval(createObject, spawnSpeed);
    }

    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function endGame() {
  clearInterval(gameInterval);
  clearInterval(timerInterval);

  gameScreen.style.display = "none";
  gameEnd.style.display = "block";

  finalScoreEl.innerText = score;

  saveScore(score);
  loadLeaderboard();
}

function restartGame() {
  gameEnd.style.display = "none";
  startGameUI();
}

function closeGame() {
  closePopup(gamePopup);
  clearInterval(gameInterval);
  clearInterval(timerInterval);
}

function createObject() {
  let obj = document.createElement("div");
  let isBomb = Math.random() < 0.2;

  obj.innerText = isBomb ? "💣" : "🎂";
  obj.className = isBomb ? "bomb" : "cake";

  obj.style.left = Math.random() * 90 + "%";
  obj.style.top = "-30px";

  let duration = Math.random() * 2 + 2;
  gameArea.appendChild(obj);

  obj.onclick = function () {
    if (isBomb) {
      score -= 2;
    } else {
      score += 1;
      if (typeof confetti === "function") {
        confetti({ particleCount: 40, spread: 50 });
      }
    }
    scoreEl.innerText = score;
    obj.remove();
  };

  obj.animate(
    [{ transform: "translateY(0px)" }, { transform: "translateY(350px)" }],
    { duration: duration * 1000, easing: "linear" }
  );

  setTimeout(() => obj.remove(), duration * 1000);
}

function saveScore(score) {
  let scores = JSON.parse(localStorage.getItem("leaderboard")) || [];
  scores.push(score);
  scores.sort((a, b) => b - a);
  scores = scores.slice(0, 5);
  localStorage.setItem("leaderboard", JSON.stringify(scores));
}

function loadLeaderboard() {
  let scores = JSON.parse(localStorage.getItem("leaderboard")) || [];
  leaderboardEl.innerHTML = "";
  scores.forEach((s, i) => {
    leaderboardEl.innerHTML += `<li>🏅 ${i + 1}. ${s}</li>`;
  });
}

/* =========================
   RIZZ GENERATOR
========================= */
let generateRizzBtn = document.getElementById("generateRizzBtn");
let rizzOutput = document.getElementById("rizzOutput");
let heartBurstContainer = document.getElementById("heartBurstContainer");

const rizzLines = [
  "Are you my favorite song? Because I could listen to you forever. 💖",
  "You walked into my life and suddenly everything felt brighter. ✨",
  "If I had one wish, I’d spend every birthday with you. 🎂",
  "You’re the kind of person my heart would always choose. ❤️",
  "Are you WiFi? Because I’m feeling a strong connection. 📶😂",
  "Do you believe in love at first sight, or should I walk by again? 😏",
  "You must be a magician, because whenever I see you, everyone else disappears. 🎩",
  "You must be a keyboard, because you’re just my type. ⌨️😂",
  "Are you cheese? Because you make everything better. 🧀",
  "If beauty were time, you’d be eternity. ⏳",
  "You must be made of stars, because you light up everything. 🌟",
  "You stole my heart... should I call the police? 🚔❤️",
  "You look like trouble... and honestly, I like that. 😉",
  "If I flirt any harder, this page might catch fire. 🔥",
  "You’re dangerously cute, and I’m not complaining. 😌",
  "I was doing fine until you showed up looking like that. 😏",
  "Are you JavaScript? Because you make my heart asynchronous. 💻❤️",
  "You must be a function, because you complete my life. 🤓",
  "Are you CSS? Because you’ve styled my whole mood. 🎨",
  "You’re like clean code — rare and beautiful. ✨"
];

let lastRizzIndex = -1;

rizzCard.onclick = function () {
  openPopup(rizzPopup);
};

function closeRizz() {
  closePopup(rizzPopup);
  setTimeout(() => {
    rizzOutput.innerHTML = "";
  }, 300);
}

generateRizzBtn.addEventListener("click", () => {
  let randomIndex;

  do {
    randomIndex = Math.floor(Math.random() * rizzLines.length);
  } while (randomIndex === lastRizzIndex && rizzLines.length > 1);

  lastRizzIndex = randomIndex;
  const randomLine = rizzLines[randomIndex];

  rizzOutput.innerHTML = `
    <div class="rizz-card">
      <div id="rizzText" class="rizz-text typing-cursor"></div>
      <button id="copyRizzBtn" class="copy-btn" style="display:none;">📋 Copy</button>
    </div>
  `;

  typeWriterEffect(randomLine, document.getElementById("rizzText"), () => {
    document.getElementById("rizzText").classList.remove("typing-cursor");
    document.getElementById("copyRizzBtn").style.display = "inline-block";

    document.getElementById("copyRizzBtn").addEventListener("click", () => {
      const text = document.getElementById("rizzText").innerText;
      navigator.clipboard.writeText(text).then(() => {
        const btn = document.getElementById("copyRizzBtn");
        btn.textContent = "✅ Copied!";
        setTimeout(() => btn.textContent = "📋 Copy", 2000);
      });
    });
  });

  heartBurst();

  if (typeof confetti === "function") {
    confetti({
      particleCount: 60,
      spread: 65,
      origin: { y: 0.7 }
    });
  }
});

function typeWriterEffect(text, element, callback) {
  let i = 0;
  element.textContent = "";

  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, 35);
    } else {
      if (callback) callback();
    }
  }

  type();
}

function heartBurst() {
  const hearts = ["💖", "💘", "💕", "❤️", "💞"];

  for (let i = 0; i < 14; i++) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];

    const startX = 45 + Math.random() * 10;
    const startY = 55 + Math.random() * 10;

    heart.style.left = `${startX}%`;
    heart.style.top = `${startY}%`;

    const xMove = (Math.random() - 0.5) * 220 + "px";
    const yMove = -(Math.random() * 180 + 60) + "px";

    heart.style.setProperty("--xMove", xMove);
    heart.style.setProperty("--yMove", yMove);

    heartBurstContainer.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 1800);
  }
}



// ===============================
// MUSIC PLAYER POPUP OPEN/CLOSE
// ===============================
const musicCard = document.getElementById("musicCard");

musicCard.onclick = () => openPopup(musicPopup);

function closeMusic() {
  closePopup(musicPopup);

  if (player && isPlaying) {
    player.pauseVideo();
    isPlaying = false;
    updateMusicUI();
  }
}

// ===============================
// YOUTUBE MUSIC PLAYER
// ===============================
const songs = [
  {
    title: "Song 1",
    videoId: "dQw4w9WgXcQ"
  },
  {
    title: "Song 2",
    videoId: "3JZ4pnNtyxQ"
  },
  {
    title: "Song 3",
    videoId: "kJQP7kiw5Fk"
  },
  {
    title: "Song 4",
    videoId: "OPf0YbXqDm0"
  },
  {
    title: "Song 5",
    videoId: "RgKAFK5djSk"
  }
];

let player;
let currentSong = 0;
let isPlaying = false;

const songTitle = document.getElementById("songTitle");
const songStatus = document.getElementById("songStatus");
const playBtn = document.getElementById("playBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const playlistCount = document.getElementById("playlistCount");

function updateMusicUI() {
  songTitle.textContent = songs[currentSong].title;
  playlistCount.textContent = `${currentSong + 1} / ${songs.length}`;
  playBtn.textContent = isPlaying ? "⏸" : "▶";
  songStatus.textContent = isPlaying ? "Now Playing 🎶" : "Paused ⏸";
}

function onYouTubeIframeAPIReady() {
  player = new YT.Player("player", {
    height: "1",
    width: "1",
    videoId: songs[currentSong].videoId,
    playerVars: {
      autoplay: 0,
      controls: 0,
      modestbranding: 1,
      rel: 0
    },
    events: {
      onReady: () => {
        updateMusicUI();
      },
      onStateChange: onPlayerStateChange
    }
  });
}

function onPlayerStateChange(event) {
  if (event.data === YT.PlayerState.ENDED) {
    nextSong();
  }
}

function playSong() {
  if (!player) return;
  player.playVideo();
  isPlaying = true;
  updateMusicUI();
}

function pauseSong() {
  if (!player) return;
  player.pauseVideo();
  isPlaying = false;
  updateMusicUI();
}

function loadSong(index, autoplay = true) {
  currentSong = index;
  player.loadVideoById(songs[currentSong].videoId);

  if (!autoplay) {
    player.pauseVideo();
    isPlaying = false;
  } else {
    isPlaying = true;
  }

  updateMusicUI();
}

function nextSong() {
  currentSong = (currentSong + 1) % songs.length;
  loadSong(currentSong, true);
}

function prevSong() {
  currentSong = (currentSong - 1 + songs.length) % songs.length;
  loadSong(currentSong, true);
}

playBtn.addEventListener("click", () => {
  if (!player) return;

  if (!isPlaying) {
    playSong();
  } else {
    pauseSong();
  }
});

nextBtn.addEventListener("click", () => {
  if (!player) return;
  nextSong();
});

prevBtn.addEventListener("click", () => {
  if (!player) return;
  prevSong();
});

// Make YouTube API global
window.onYouTubeIframeAPIReady = onYouTubeIframeAPIReady;

/* =========================
   FOOTER
========================= */
const footer = document.createElement("footer");
footer.style.textAlign = "center";
footer.style.padding = "20px";
footer.innerHTML = "made for you <br> developed by us";
mainContent.appendChild(footer);