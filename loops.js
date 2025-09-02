let secretNumber;
let attempts;
let score = 0;
let maxRange = 100;

function setDifficulty() {
    const level = document.getElementById('difficulty').value;
    if (level == "easy") maxRange = 50;
    else if (level == "medium" ) maxRange = 100;
    else maxRange = 200;
}

function startGame() {
    setDifficulty();
    secretNumber = Math.floor(Math.random() * maxRange) + 1;
    attempts = 0;
    document.getElementById('message').textContent = "I'm thinking of a number between 1 and ${maxRange}...";
    document.getElementById("guessInput").value = "";
    document.getElementById("restartGame");
    document.getElementById("countdown").textContent = "";
}

function updateLeaderboard() {
    let leaderboard = JSON.parse(localStorage.getItem(leaderboard)) || [];
    leaderboard.push({ name, score });
    leaderboard.sort((a, b) =>  b.score - a.score);
    leaderboard = leaderboard.slice(0, 5);
    localStorage.setItem('leaderboard', JSON.stringify(leaderboard));
    renderLeaderboard();
}

function renderLeaderboard() {
    const list = document.getElementById('leaderboard');
    list.innerHTML = "";
    const leaderboard = JSON.parse(localStorage.getItem('leaderboard')) || [];
    leaderboard.forEach(entry => {
        const li = document.createElement('li');
        li.textContent = `${entry.name}: ${entry.score}`;
        list.appendChild(li);
    });
}
document.getElementById('submitGuess').addEventListener('click', () => {
    const guess = parseInt(document.getElementById('submitGuess').value);
    attempts++;
    if (guess === secretNumber) {
        score += Math.max(10 - attempts, 1);
        document.getElementById('score').textContent = `Score: ${score}`;
        document.getElementById('message').textContent = `✅ Correct! The number was ${secretNumber}. Attempts: ${attempts} tries.`;

        const playerName = prompt("Enter your name for the leaderboard:");
        updateLeaderboard(playerName || "Anonymous", score);

        document.getElementById("restartGame").style.display = 'inline-block';
        startGame();

        let countdownText = "🔁 Restarting in ";
        for (let i = 3; i > 0; i--) {
            countdownText += i + "...";
            setTimeout(() => {
                document.getElementById("countdown").textContent = countdownText;
                 setTimeout(() => {
        startGame();
        }, 1000);
            }, (3 - i) * 1000);
        }
        document.getElementById("countdown").textContent = countdownText;
    } else if(guess < secretNumber) {
        document.getElementById('message').textContent = "📉 Too low! Try again.";
    } else {
        document.getElementById('message').textContent = "📈 Too high! Try again.";
    }
});
document.getElementById('restartGame').addEventListener('click', () => {
    // startGame();
    do {
        startGame(); 
    } while (false);
});

document.getElementById("difficulty").addEventListener("change", startGame);
    startGame();
    renderLeaderboard();
