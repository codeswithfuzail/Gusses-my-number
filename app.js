let secretPageNumber = Math.trunc(Math.random() * 20) + 1;
let gameScore = 20;
let topScore = 0;

const displayStatusMessage = function (msg) {
    const msgEl = document.querySelector('.message');
    msgEl.textContent = msg;
    msgEl.classList.remove('bump');
    void msgEl.offsetWidth; // restart animation
    msgEl.classList.add('bump');
};

const shakeElement = function (el) {
    el.classList.remove('shake');
    void el.offsetWidth;
    el.classList.add('shake');
};

const flashElement = function (el) {
    el.classList.remove('flash');
    void el.offsetWidth;
    el.classList.add('flash');
};

const launchConfetti = function () {
    const colors = ['#60b347', '#eee', '#ffd93d', '#ff6b6b', '#4ecdc4', '#ffa94d'];
    const pieceCount = 80;

    for (let i = 0; i < pieceCount; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.left = Math.random() * 100 + 'vw';
        piece.style.backgroundColor = colors[Math.trunc(Math.random() * colors.length)];
        piece.style.animationDuration = (2 + Math.random() * 1.5) + 's';
        piece.style.animationDelay = (Math.random() * 0.4) + 's';
        piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
        document.body.appendChild(piece);

        setTimeout(() => piece.remove(), 4000);
    }
};

document.querySelector('.check').addEventListener('click', function () {
    const userGuessValue = Number(document.querySelector('.guess').value);
    const guessInput = document.querySelector('.guess');
    const numberEl = document.querySelector('.number');

    if (!userGuessValue) {
        displayStatusMessage('⛔ No number!');
        shakeElement(guessInput);
    } else if (userGuessValue === secretPageNumber) {
        displayStatusMessage('🎉 Correct Number!');
        numberEl.textContent = secretPageNumber;
        document.querySelector('body').style.backgroundColor = '#60b347';
        numberEl.style.width = '18rem';

        numberEl.classList.remove('pop');
        void numberEl.offsetWidth;
        numberEl.classList.add('pop');

        document.body.classList.remove('win-shine');
        void document.body.offsetWidth;
        document.body.classList.add('win-shine');

        launchConfetti();

        if (gameScore > topScore) {
            topScore = gameScore;
            document.querySelector('.highscore').textContent = topScore;
            flashElement(document.querySelector('.highscore'));
        }
    } else if (userGuessValue !== secretPageNumber) {
        shakeElement(guessInput);
        if (gameScore > 1) {
            displayStatusMessage(userGuessValue > secretPageNumber ? '📈 Too high!' : '📉 Too low!');
            gameScore--;
            document.querySelector('.score').textContent = gameScore;
            flashElement(document.querySelector('.score'));
        } else {
            displayStatusMessage('💥 You lost the game!');
            document.querySelector('.score').textContent = 0;
            flashElement(document.querySelector('.score'));
            shakeElement(numberEl);
        }
    }
});

document.querySelector('.guess').addEventListener('keyup', function (e) {
    if (e.key === 'Enter') {
        document.querySelector('.check').click();
    }
});

document.querySelector('.again').addEventListener('click', function () {
    gameScore = 20;
    secretPageNumber = Math.trunc(Math.random() * 20) + 1;

    displayStatusMessage('Start guessing...');
    document.querySelector('.score').textContent = gameScore;
    document.querySelector('.number').textContent = '?';
    document.querySelector('.guess').value = '';

    document.querySelector('body').style.backgroundColor = '#222';
    document.querySelector('.number').style.width = '12rem';
    document.querySelector('.number').classList.remove('pop');
});