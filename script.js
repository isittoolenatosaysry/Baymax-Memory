const cards = document.querySelectorAll(".card");
const shuffleButton = document.getElementById("shuffleBtn");

let firstCard = null;
let secondCard = null;
let boardLocked = false;

// Klick-Events für Karten
cards.forEach(card => {
  card.addEventListener("click", handleCardClick);
});

// Button: mischen
shuffleButton.addEventListener("click", shuffleCards);

// Beim Laden einmal mischen
shuffleCards();

function handleCardClick() {
  if (boardLocked) return;
  if (this === firstCard) return;
  if (this.classList.contains("matched")) return;

  this.classList.add("flipped");

  if (!firstCard) {
    firstCard = this;
    return;
  }

  secondCard = this;
  boardLocked = true;

  checkForMatch();
}

function checkForMatch() {
  const isMatch = firstCard.dataset.card === secondCard.dataset.card;

  if (isMatch) {
    markAsMatched();
  } else {
    unflipCards();
  }
}

function markAsMatched() {
  firstCard.classList.add("matched");
  secondCard.classList.add("matched");
  resetTurn();
}

function unflipCards() {
  setTimeout(() => {
    firstCard.classList.remove("flipped");
    secondCard.classList.remove("flipped");
    resetTurn();
  }, 800);
}

function resetTurn() {
  firstCard = null;
  secondCard = null;
  boardLocked = false;
}

function shuffleCards() {
  // Reset Zustand + zufällige Reihenfolge
  cards.forEach(card => {
    card.classList.remove("flipped", "matched");
    card.style.order = Math.floor(Math.random() * 1000);
  });

  resetTurn();
}
