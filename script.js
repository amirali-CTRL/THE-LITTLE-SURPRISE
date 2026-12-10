
const introScreen = document.getElementById("introScreen");
const gameScreen = document.getElementById("gameScreen");
const gameOverScreen = document.getElementById("gameOverScreen");
const rewardScreen = document.getElementById("rewardScreen");

const startButton = document.getElementById("startButton");
const retryButton = document.getElementById("retryButton");
const restartButton = document.getElementById("restartButton");

const gameBoard = document.getElementById("gameBoard");
const timerDisplay = document.getElementById("timer");
const matchesDisplay = document.getElementById("matches");
const movesDisplay = document.getElementById("moves");

const symbols = ["💗", "🌸", "🦋", "⭐", "🎀"];

let firstCard = null;
let secondCard = null;
let lockBoard = false;

let matches = 0;
let moves = 0;
let timeLeft = 90;
let timerInterval = null;
let gameFinished = false;

function showScreen(screen) {
    document.querySelectorAll(".screen").forEach(item => {
        item.classList.remove("active");
    });

    screen.classList.add("active");
}

function startGame() {
    clearInterval(timerInterval);

    firstCard = null;
    secondCard = null;
    lockBoard = false;

    matches = 0;
    moves = 0;
    timeLeft = 90;
    gameFinished = false;

    matchesDisplay.textContent = "0 / 5";
    movesDisplay.textContent = "0";
    timerDisplay.textContent = "90";

    gameBoard.innerHTML = "";

    let cards = [...symbols, ...symbols];

    // Shuffle cards
    for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
    }

    // Create cards
    cards.forEach((symbol, index) => {
        const card = document.createElement("div");

        card.className = "game-card";
        card.dataset.symbol = symbol;

        card.innerHTML = `
            <div class="card-inner">
                <div class="card-face card-front">?</div>
                <div class="card-face card-back">${symbol}</div>
            </div>
        `;

        card.addEventListener("click", () => flipCard(card));

        gameBoard.appendChild(card);
    });

    showScreen(gameScreen);
    startTimer();
}

function flipCard(card) {
    if (
        lockBoard ||
        gameFinished ||
        card.classList.contains("flipped") ||
        card.classList.contains("matched")
    ) {
        return;
    }

    card.classList.add("flipped");

    if (!firstCard) {
        firstCard = card;
        return;
    }

    secondCard = card;
    moves++;

    movesDisplay.textContent = moves;

    checkMatch();
}

function checkMatch() {
    const isMatch =
        firstCard.dataset.symbol === secondCard.dataset.symbol;

    if (isMatch) {
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        matches++;
        matchesDisplay.textContent = `${matches} / 5`;

        resetTurn();

        if (matches === 5) {
            winGame();
        }

        return;
    }

    lockBoard = true;

    setTimeout(() => {
        firstCard.classList.remove("flipped");
        secondCard.classList.remove("flipped");

        resetTurn();
    }, 850);
}

function resetTurn() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
}

function startTimer() {
    timerInterval = setInterval(() => {
        if (gameFinished) return;

        timeLeft--;
        timerDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            loseGame();
        }
    }, 1000);
}

function winGame() {
    gameFinished = true;
    clearInterval(timerInterval);

    setTimeout(() => {
        showScreen(rewardScreen);
    }, 800);
}

function loseGame() {
    gameFinished = true;
    clearInterval(timerInterval);
    showScreen(gameOverScreen);
}

// Button events


const backgroundMusic = document.getElementById("backgroundMusic");

startButton.addEventListener("click", () => {

    // Start the game first
    startGame();

    // Play music if available
    if (backgroundMusic) {
        backgroundMusic.currentTime = 0;

        backgroundMusic.play().catch(error => {
            console.error("Music playback error:", error);
        });
    } else {
        console.error("Background music element not found!");
    }

});

retryButton.addEventListener("click", startGame);
restartButton.addEventListener("click", startGame);


retryButton.addEventListener("click", startGame);

restartButton.addEventListener("click", startGame);
