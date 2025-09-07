const startBtn = document.getElementById("startBtn");
const statusEl = document.getElementById("status");
const content = document.getElementById("content");
const toast = document.getElementById("toast");

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
recognition.lang = "en-US";
recognition.interimResults = false;

startBtn.addEventListener("click", () => {
  recognition.start();
  startBtn.classList.add("listening");
  statusEl.textContent = "🎤 Listening...";
});

recognition.onresult = (event) => {
  const command = event.results[0][0].transcript.toLowerCase();
  statusEl.textContent = `You said: "${command}"`;
  startBtn.classList.remove("listening");

  if (command.includes("dark mode")) {
    document.body.className = "dark";
    updateContent("🌑 Dark mode activated", "Dark mode activated");
  } else if (command.includes("light mode")) {
    document.body.className = "light";
    updateContent("☀️ Light mode activated", "Light mode activated");
  } else if (command.includes("about")) {
    updateContent("ℹ️ This is the About section for Bilal's Voice Assistant.", "Showing about section");
  } else if (command.includes("projects")) {
    updateContent("💻 Here are Bilal's Projects: Voice Assistant, Gesture Control, Flight Tracker...", "Showing projects");
  } else if (command.includes("hello")) {
    updateContent("👋 Hey Bilal! Nice to hear you.", "Hello Bilal");
  } else if (command.includes("change background to")) {
    const color = command.replace("change background to", "").trim();
    document.body.style.background = color;
    updateContent(`🎨 Background changed to ${color}`, `Background changed to ${color}`);
  } else {
    updateContent(`🤔 Command not recognized: "${command}"`, "Command not recognized");
  }
};

recognition.onerror = (event) => {
  statusEl.textContent = "❌ Error: " + event.error;
  startBtn.classList.remove("listening");
};

const startBtn = document.getElementById("start-btn");
const output = document.getElementById("output");
const mic = document.getElementById("mic");
const toast = document.getElementById("toast");

const contacts = {
  mum: "+2348032031930",
  dad: "+2348032031923",
  bestie: "+2347012349876"
};

// Voice recognition setup
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
recognition.lang = "en-US";
recognition.interimResults = false;

startBtn.addEventListener("click", () => {
  recognition.start();
  mic.classList.add("listening");
  output.textContent = "🎤 Listening...";
});

recognition.onresult = (event) => {
  const transcript = event.results[0][0].transcript.toLowerCase();
  output.textContent = `You said: "${transcript}"`;
  mic.classList.remove("listening");
  handleCommand(transcript);
};

recognition.onerror = (event) => {
  output.textContent = `❌ Error: ${event.error}`;
  mic.classList.remove("listening");
};

recognition.onstart = () => {
  output.textContent = "🎤 Mic is active, start speaking...";
  mic.classList.add("listening");
};

recognition.onend = () => {
  output.textContent += "\n(Mic stopped)";
  mic.classList.remove("listening");
};

// Speak response
function speak(text) {
  const synth = window.speechSynthesis;
  const utterance = new SpeechSynthesisUtterance(text);
  synth.speak(utterance);
}

// Toast function
function showToast(message) {
  toast.textContent = message;
  toast.className = "show";
  setTimeout(() => {
    toast.className = toast.className.replace("show", "");
  }, 2500);
}

// Command handler
function handleCommand(command) {
  if (command.startsWith("call ")) {
    const name = command.replace("call ", "").trim();
    if (contacts[name]) {
      output.innerHTML = `📞 Calling ${name} (${contacts[name]})... <br><a href="tel:${contacts[name]}">Dial now</a>`;
      speak(`Calling ${name}`);
      showToast(`Calling ${name}`);
      window.location.href = `tel:${contacts[name]}`;
    } else {
      output.textContent = `❌ Contact "${name}" not found.`;
      speak(`I couldn't find ${name} in your contacts`);
      showToast(`Contact ${name} not found`);
    }
  } 

  // Website opening
  else if (command.includes("open youtube")) {
    openWebsite("YouTube", "https://www.youtube.com");
  }
  else if (command.includes("open spotify")) {
    openWebsite("Spotify", "https://open.spotify.com");
  }
  else if (command.includes("open whatsapp")) {
    openWebsite("WhatsApp", "https://web.whatsapp.com");
  }
  else if (command.includes("open instagram")) {
    openWebsite("Instagram", "https://www.instagram.com");
  }
  else if (command.includes("open twitter") || command.includes("open x")) {
    openWebsite("Twitter", "https://twitter.com");
  }
  else if (command.includes("open tiktok")) {
    openWebsite("TikTok", "https://www.tiktok.com");
  }
  else if (command.includes("open facebook")) {
    openWebsite("Facebook", "https://www.facebook.com");
  }
  else if (command.includes("open gmail")) {
    openWebsite("Gmail", "https://mail.google.com");
  }
  else if (command.includes("open google")) {
    openWebsite("Google", "https://www.google.com");
  }
  else {
    output.textContent = "❓ Command not recognized.";
    speak("Sorry, I don't understand.");
    showToast("Command not recognized");
  }
}

// Function to open websites
function openWebsite(appName, url) {
  output.innerHTML = `🌐 Opening ${appName}...`;
  speak(`Opening ${appName}`);
  showToast(`Opening ${appName}`);
  window.open(url, "_blank");
}