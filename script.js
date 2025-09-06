// ✅ Your Unsplash API Access Key
const UNSPLASH_ACCESS_KEY = "V_x-nhPeeSuCJXVlG5w68rPQW8lPF564rZ--lFNTAmY";

const startBtn = document.getElementById("start");
const spokenText = document.getElementById("spoken-text");
const imageResults = document.getElementById("image-results");

// Set up Speech Recognition
let recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
recognition.lang = "en-US";
recognition.interimResults = false;
recognition.continuous = false;

// When speech is recognized
recognition.addEventListener("result", async (event) => {
  const transcript = event.results[0][0].transcript;
  spokenText.textContent = "You said: " + transcript;

  // Fetch images from Unsplash
  fetchImages(transcript);
});

// Start listening on button click
startBtn.addEventListener("click", () => {
  spokenText.textContent = "Listening...";
  recognition.start();
});

// Fetch images from Unsplash API
async function fetchImages(query) {
  const url = `https://api.unsplash.com/search/photos?query=${query}&per_page=9&client_id=${UNSPLASH_ACCESS_KEY}`;
  
  const response = await fetch(url);
  const data = await response.json();

  // Clear previous results
  imageResults.innerHTML = "";

  if (data.results.length === 0) {
    imageResults.innerHTML = "<p>No images found. Try another word.</p>";
    return;
  }

  // Display images with credits (Unsplash requirement)
  data.results.forEach(imgData => {
    const container = document.createElement("div");

    const img = document.createElement("img");
    img.src = imgData.urls.small;
    img.alt = imgData.alt_description;

    const credit = document.createElement("p");
    credit.innerHTML = `Photo by <a href="${imgData.user.links.html}?utm_source=voice_image_search&utm_medium=referral" target="_blank">${imgData.user.name}</a> on <a href="https://unsplash.com" target="_blank">Unsplash</a>`;

    container.appendChild(img);
    container.appendChild(credit);
    imageResults.appendChild(container);
  });
}

