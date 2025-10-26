const result = document.getElementById("result");
const startBtn = document.getElementById("start");
const toggle = document.getElementById("listenToggle");
const coinInner = document.getElementById("coin-inner");
const spinSound = document.getElementById("spinSound");

let listeningMode = true;

toggle.addEventListener("change", () => {
  listeningMode = toggle.checked;
  alert(`Listening Mode: ${listeningMode ? "ON" : "OFF"}`);
});

// Setup speech recognition
const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
recognition.lang = "en-US";

startBtn.addEventListener("click", () => {
  result.textContent = "🎧 Listening... say 'head' or 'tail'";
  recognition.start();
});

recognition.onresult = (event) => {
  const speech = event.results[0][0].transcript.toLowerCase();
  let call = speech.includes("head")
    ? "head"
    : speech.includes("tail")
    ? "tail"
    : null;

  if (!call) {
    result.textContent = "❌ Couldn't hear clearly. Try again!";
    return;
  }

  // Decide outcome based on listening mode
  const outcome =
    listeningMode === true ? call : call === "head" ? "tail" : "head";

  // Play spin sound
  spinSound.currentTime = 0;
  spinSound.play();

  // Animate the coin flip
  flipCoin(outcome);

  // Delay the result text until animation ends
  setTimeout(() => {
    const message = `You called: ${call.toUpperCase()} → Result: ${outcome.toUpperCase()}`;
    result.textContent = message;
    speakResult(outcome); // Voice feedback
  }, 1200);
};

function flipCoin(outcome) {
  coinInner.style.animation = "none";
  void coinInner.offsetWidth; // reset animation

  // Random extra spins for realism
  const spins = Math.floor(Math.random() * 2) + 3; // 3 to 4 spins
  const finalRotation = outcome === "head" ? 0 : 180;

  coinInner.style.animation = `flip 1s ease-in-out`;
  setTimeout(() => {
    coinInner.style.transform = `rotateY(${spins * 360 + finalRotation}deg)`;
  }, 100);
}

// 🔊 Voice feedback after result
function speakResult(outcome) {
  const synth = window.speechSynthesis;
  const utter = new SpeechSynthesisUtterance(`It's ${outcome}!`);
  utter.rate = 1;
  utter.pitch = 1;
  utter.volume = 1;
  synth.speak(utter);
}
