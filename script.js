const jokes = [
  "Why don't scientists trust atoms? Because they make up everything!",
  "What do you call fake spaghetti? An impasta!",
  "Why did the scarecrow win an award? Because he was outstanding in his field!",
  "Why did the math book look sad? Because it had too many problems.",
  "I told my computer I needed a break, and it said: 'No problem, I'll go to sleep!'",
  "Parallel lines have so much in common. It’s a shame they’ll never meet.",
  "Why do cows wear bells? Because their horns don’t work!",
  "I used to play piano by ear, but now I use my hands.",
  "What do you call cheese that isn’t yours? Nacho cheese!",
  "What do you call a factory that makes good products? A satisfactory."
];

const jokeBox = document.getElementById("joke");
const btn = document.getElementById("btn");

btn.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * jokes.length);
  jokeBox.classList.remove("fade");
  void jokeBox.offsetWidth; // restart animation
  jokeBox.classList.add("fade");
  jokeBox.textContent = jokes[randomIndex];
});

// Smooth fade animation when joke changes
const style = document.createElement("style");
style.innerHTML = `
.fade {
  animation: fadeText 0.5s ease-in-out;
}
@keyframes fadeText {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}`;
document.head.appendChild(style);
