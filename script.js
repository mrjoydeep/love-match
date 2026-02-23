// Create one floating heart
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";

    // Random horizontal position
    heart.style.left = Math.random() * 100 + "vw";

    // Random size
    const size = Math.random() * 2.2 + 1.8; // 1.8rem – 4.0rem
    heart.style.fontSize = size + "rem";

    // Slow float duration: 10–18 seconds
    const duration = Math.random() * 8 + 10;
    heart.style.animationDuration = duration + "s";

    // Random start delay
    const delay = Math.random() * 4;
    heart.style.animationDelay = delay + "s";

    document.querySelector(".hearts").appendChild(heart);

    // Remove after animation + buffer
    setTimeout(() => {
        heart.remove();
    }, (duration + delay + 2) * 1000);
}

// Spawn hearts more frequently → denser romantic atmosphere
setInterval(createHeart, Math.random() * 500 + 300); // ≈ every 0.3–0.8 seconds

// ────────────────────────────────────────────────
// Love percentage calculator
function calculate() {
    const name1 = document.getElementById("name1").value.trim();
    const name2 = document.getElementById("name2").value.trim();
    
    const resultDiv  = document.getElementById("result");
    const percentEl  = document.getElementById("percent");
    const taglineEl  = document.getElementById("tagline");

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
    resultDiv.scrollIntoView({ behavior: "smooth" });
}

function getTagline(score) {
    if (score >= 95) return "Soulmates confirmed! Written in the stars 🌟";
    if (score >= 85) return "Wow… serious chemistry! 🔥❤️";
    if (score >= 70) return "Pretty solid match — go make memories! 😍";
    if (score >= 50) return "There's potential… keep flirting! 😉";
    if (score >= 30) return "Opposites attract? Worth a shot 👀";
    return "Maybe just friends? Try again tomorrow 😅💔";
}