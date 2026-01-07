
const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach(item => {
  const question = item.querySelector(".faq-question");
  question.addEventListener("click", () => {
    faqItems.forEach(i => {
      if (i !== item) {
        i.classList.remove("active");
      }
    });
    item.classList.toggle("active");
  });
});



const faqSearch = document.getElementById("faqSearch");

faqSearch.addEventListener("input", () => {
  const searchValue = faqSearch.value.toLowerCase();

  faqItems.forEach(item => {
    const questionText = item
      .querySelector(".faq-question")
      .innerText
      .toLowerCase();

    if (questionText.includes(searchValue)) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
});


document.addEventListener("DOMContentLoaded", () => {
  const revealElements = document.querySelectorAll(
    ".hero-1, .hero-2, .about-text, .about-video, .tournament-card, .creator-card, .footer-grid"
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal");
        } else {
          entry.target.classList.remove("reveal");
        }
      });
    },
    {
      threshold: 0.2
    }
  );

  revealElements.forEach(el => observer.observe(el));
}); 


const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const counter = entry.target;
      const target = +counter.getAttribute("data-target");
      let current = 0;

      const increment = Math.ceil(target / 100);

      const updateCounter = () => {
        current += increment;
        if (current >= target) {
          counter.textContent = target.toLocaleString() + "+";
        } else {
          counter.textContent = current.toLocaleString();
          requestAnimationFrame(updateCounter);
        }
      };

      updateCounter();
      observer.unobserve(counter);
    });
  },
  { threshold: 0.6 }
);

counters.forEach(counter => counterObserver.observe(counter));



document.addEventListener("DOMContentLoaded", () => {

  /* ===== PLAYER DATA ===== */
  const players = [
    { name: "AT-COVEY", score: 2450 },
    { name: "MADDOX", score: 3120 },
    { name: "CALL OF JUTE", score: 2890 },
    { name: "SMK SORRYMAN", score: 1980 },
    { name: "GAMERX", score: 1700 },
    { name: "STRATEGYQUEEN", score: 2200 }
  ];

  const leaderboardList = document.getElementById("leaderboardList");
  const leaderboardSearch = document.getElementById("leaderboardSearch");
  const openBtn = document.getElementById("footerLeaderboard");
  const popup = document.getElementById("leaderboardPopup");
  const closeBtn = document.getElementById("closeLeaderboard");

  /* ===== SORT BY SCORE ===== */
  players.sort((a, b) => b.score - a.score);

  /* ===== RENDER FUNCTION ===== */
  function renderLeaderboard(list) {
    leaderboardList.innerHTML = "";

    if (list.length === 0) {
      leaderboardList.innerHTML =
        `<p style="text-align:center;color:#888;">No players found</p>`;
      return;
    }

    list.forEach((player, index) => {
      let badge = "";
      if (index === 0) badge = "🥇";
      else if (index === 1) badge = "🥈";
      else if (index === 2) badge = "🥉";

      const item = document.createElement("div");
      item.className = "leaderboard-item";

      item.innerHTML = `
        <div class="rank">${index + 1}</div>
        <div class="badge">${badge}</div>
        <div class="player-name">${player.name}</div>
        <div class="score">${player.score}</div>
      `;

      leaderboardList.appendChild(item);
    });
  }

  /* ===== INITIAL RENDER ===== */
  renderLeaderboard(players);

  /* ===== SEARCH ===== */
  leaderboardSearch.addEventListener("input", () => {
    const value = leaderboardSearch.value.toLowerCase().trim();

    const filtered = players.filter(player =>
      player.name.toLowerCase().includes(value)
    );

    renderLeaderboard(filtered);
  });

  /* ===== OPEN POPUP ===== */
  openBtn.addEventListener("click", (e) => {
    e.preventDefault();
    popup.classList.add("active");
    renderLeaderboard(players); // refresh when opened
  });

  /* ===== CLOSE POPUP ===== */
  closeBtn.addEventListener("click", () => {
    popup.classList.remove("active");
  });

  popup.addEventListener("click", (e) => {
    if (e.target === popup) {
      popup.classList.remove("active");
    }
  });

});
