document.addEventListener("DOMContentLoaded", function() {
  // Create floating hearts
  function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";

    // Random horizontal position
    heart.style.left = Math.random() * 100 + "vw";
    // Random animation duration
    const duration = Math.random() * 8 + 6;
    heart.style.animationDuration = duration + "s";

    document.querySelector(".hearts").appendChild(heart);

    // Remove after animation
    setTimeout(() => {
      heart.remove();
    }, duration * 1000);
  }

  // Spawn hearts
  setInterval(createHeart, 300);

  // Create twinkling stars
  function createStars() {
    const starsContainer = document.querySelector(".stars");
    for (let i = 0; i < 30; i++) {
      const star = document.createElement("div");
      star.classList.add("star");
      star.innerHTML = "✨";
      star.style.top = Math.random() * 100 + "vh";
      star.style.left = Math.random() * 100 + "vw";
      star.style.animationDelay = Math.random() * 4 + "s";
      starsContainer.appendChild(star);
    }
  }

  // Create love particles
  function createParticles() {
    const particlesContainer = document.querySelector(".particles");
    for (let i = 0; i < 20; i++) {
      const particle = document.createElement("div");
      particle.classList.add("particle");
      particle.innerHTML = "✨";
      particle.style.left = Math.random() * 100 + "vw";
      particle.style.animationDuration = Math.random() * 5 + 5 + "s";
      particle.style.animationDelay = Math.random() * 3 + "s";
      particlesContainer.appendChild(particle);
    }
  }

  // Love percentage calculator
  function calculate() {
    const name1 = document.getElementById("name1").value.trim();
    const name2 = document.getElementById("name2").value.trim();
    const resultDiv = document.getElementById("result");
    const percentEl = document.getElementById("percent");
    const taglineEl = document.getElementById("tagline");

    if (!name1 || !name2) {
      alert("Please enter both names! 💕");
      return;
    }

    // Fake compatibility score
    let score = 0;
    const combined = (name1 + name2).toLowerCase();
    for (let i = 0; i < combined.length; i++) {
      score += combined.charCodeAt(i);
    }

    score = 18 + (score % 83) + Math.floor(Math.random() * 8);
    if (score > 100) score = 100;

    percentEl.textContent = score + "%";
    taglineEl.textContent = getTagline(score);

    resultDiv.classList.remove("hidden");
    resultDiv.classList.add("show");
    resultDiv.scrollIntoView({ behavior: "smooth" });
  }

  function getTagline(score) {
    if (score >= 95) return "Soulmates confirmed! Written in the stars 🌟";
    if (score >= 85) return "Wow… serious chemistry! 🔥❤️";
    if (score >= 70) return "Pretty solid match — good luck! 😍";
    if (score >= 50) return "There's potential… keep going on! 😉";
