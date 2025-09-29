/* ==== CAROUSEL SCRIPT ==== */
const images = document.querySelectorAll(".carousel img");
const indicators = document.querySelectorAll(".indicators span");
let currentIndex = 0;
const total = images.length;

const updateCarousel = () => {
  images.forEach((img, i) => img.classList.toggle("active", i === currentIndex));
  indicators.forEach((dot, i) => dot.classList.toggle("active", i === currentIndex));
};

document.getElementById("next").addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % total;
  updateCarousel();
});

document.getElementById("prev").addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + total) % total;
  updateCarousel();
});

indicators.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    currentIndex = i;
    updateCarousel();
  });
});

// Auto-play every 4s
setInterval(() => {
  currentIndex = (currentIndex + 1) % total;
  updateCarousel();
}, 4000);

/* ==== API JOKE FETCH ==== */
async function getJoke() {
  const jokeEl = document.getElementById("joke");
  jokeEl.textContent = "⏳ Loading joke...";
  try {
    const response = await fetch("https://official-joke-api.appspot.com/random_joke");
    const data = await response.json();
    jokeEl.textContent = `${data.setup} 😂 ${data.punchline}`;
  } catch (error) {
    jokeEl.textContent = "❌ Failed to load a joke. Try again!";
  }
}
