let displayCounter = 0;
const displayCounterText = document.querySelector("#display-counter");
const grid = document.querySelector("#grid");
const timerText = document.querySelector("#timer");

const cards = ["🐶", "🐱", "🦊", "🐸", "🦁", "🐼", "🐨", "🐯"];
const deck = [...cards, ...cards]; // double
deck.sort(() => Math.random() - 0.5); // quick shuffle

let openedCards = [];
let boardLocked = false;
let cardsOpened = new Set();

let startTime = null;
let timerInterval = null;

for (const picture of deck) {
  const button = document.createElement("button");
  button.textContent = "❓";

  button.onclick = () => {
    if (boardLocked || button.classList.contains("revealed")) {
      return;
    }

    displayCounter += 1;
    displayCounterText.textContent = displayCounter;
    button.classList.add("turn", "revealed"); // turn halfway and revealed

    button.textContent = picture;
    setTimeout(() => button.classList.remove("turn"), 200); //turn back after 200 ms

    openedCards.push(button);
    cardsOpened.add(button);

    if (displayCounter === 1) {
      startTimer();
    }

    if (openedCards.length === 2) {
      boardLocked = true;
      const firstCard = openedCards[0];
      const secondCard = openedCards[1];

      setTimeout(() => {
        firstCard.textContent = "❓";
        secondCard.textContent = "❓";
        firstCard.classList.remove("revealed");
        secondCard.classList.remove("revealed");
        openedCards = [];
        boardLocked = false;

        if (cardsOpened.size === deck.length) {
          stopTimer();
        }
      }, 1200);
    }
  };

  grid.append(button);
}

function startTimer() {
  if (startTime !== null) return;

  startTime = Date.now();

  timerInterval = setInterval(() => {
    const elapsedTime = Date.now() - startTime;
    const seconds = Math.floor(elapsedTime / 1000) % 60;
    const minutes = Math.floor(elapsedTime / 60000);

    timerText.textContent = `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
  }, 1000);
}

function stopTimer() {
  if (timerInterval !== null) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}
