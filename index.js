const emotions = [
    { name: 'happy', emoji: '😊' },
    { name: 'sad', emoji: '😢' },
    { name: 'angry', emoji: '😠' },
    { name: 'surprised', emoji: '😮' }
];

let score = 0, timeLeft = 30, currentEmotion = '', timerId;

function startGame() {
    score = 0; timeLeft = 30;
    document.getElementById('score').innerText = score;
    document.getElementById('time').innerText = timeLeft;
    document.getElementById('feedback').innerText = '';
    document.getElementById('start-button').disabled = true;
    timerId = setInterval(countdown, 1000);
    nextRound();
}

function countdown() {
    timeLeft--;
    document.getElementById('time').innerText = timeLeft;
    if (timeLeft <= 0) endGame();
}

function nextRound() {
    const rand = emotions[Math.floor(Math.random() * emotions.length)];
    currentEmotion = rand.name;
    document.getElementById('face-emoji').innerText = rand.emoji;
}

function checkEmotion(selected) {
    if (!timerId) return;
    const fb = document.getElementById('feedback');
    if (selected === currentEmotion) {
        score++;
        fb.innerText = 'Correct';
    } else {
        fb.innerText = 'Try again';
    }
    document.getElementById('score').innerText = score;
    nextRound();
}

function endGame() {
    clearInterval(timerId); timerId = null;
    document.getElementById('feedback').innerText = `Well done — ${score} points`;
    document.getElementById('start-button').disabled = false;
}