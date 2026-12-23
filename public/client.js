
const socket = io();

const nameContainer = document.getElementById('nameContainer');
const gameArea = document.getElementById('gameArea');

const playerNameInput = document.getElementById('playerName');
const startGameButton = document.getElementById('startGame');

const playerId = document.getElementById('playerId');
const timer = document.getElementById('timer');

const questionElement = document.getElementById('question');
const answersContainer = document.getElementById('answers');

const sendAnswerButton = document.getElementById('sendAnswer');
const message = document.getElementById('message');

const resultsContainer = document.getElementById('resultsContainer');

let selectedAnswer = null;

let countdownInterval = null;

socket.on('connect', () => {
    console.log('Connected to server:', socket.id);
});

startGameButton.addEventListener('click', () => {

    const name = playerNameInput.value.trim();

    if (!name) {
        alert('נא להכניס שם');
        return;
    }

    socket.emit('setName', name);

    nameContainer.style.display = 'none';
    gameArea.style.display = 'block';

    playerId.textContent = 'שלום ' + name;
});

socket.on('newQuestion', (data) => {

    clearInterval(countdownInterval);

    selectedAnswer = null;

    message.textContent = '';
    sendAnswerButton.disabled = true;

    questionElement.textContent =
        `שאלה ${data.questionNumber} מתוך ${data.totalQuestions}: ${data.question}`;

    answersContainer.innerHTML = '';

    data.answers.forEach((answer, index) => {

        const button = document.createElement('button');

        button.textContent = (index + 1) + '. ' + answer;

        button.addEventListener('click', () => {

            if (selectedAnswer !== null) {
                return;
            }

            selectedAnswer = index + 1;

            const allButtons =
                answersContainer.querySelectorAll('button');

            allButtons.forEach(btn => {
                btn.classList.remove('selected');
            });

            button.classList.add('selected');

            sendAnswerButton.disabled = false;
        });

        answersContainer.appendChild(button);
    });

    startCountdown(data.timeLeft);
});


function startCountdown(seconds) {

    let timeLeft = seconds;

    timer.textContent = 'זמן שנותר: ' + timeLeft + ' שניות';

    countdownInterval = setInterval(() => {

        timeLeft--;

        timer.textContent = 'זמן שנותר: ' + timeLeft + ' שניות';

        if (timeLeft <= 0) {

            clearInterval(countdownInterval);

            timer.textContent = 'הזמן הסתיים!';

            sendAnswerButton.disabled = true;
        }

    }, 1000);
}


sendAnswerButton.addEventListener('click', () => {

    if (selectedAnswer === null) {
        return;
    }

    socket.emit('answer', selectedAnswer);

    sendAnswerButton.disabled = true;
});

socket.on('answerReceived', (isCorrect) => {

    if (isCorrect) {
        message.textContent = 'התשובה נקלטה בהצלחה!';
    } else {
        message.textContent = 'התשובה נקלטה. ממתינות לשאלה הבאה...';
    }

    const allButtons = answersContainer.querySelectorAll('button');

    allButtons.forEach(button => {
        button.disabled = true;
    });
});

socket.on('correctAnswer', (correctAnswer) => {

    clearInterval(countdownInterval);

    timer.textContent = 'השאלה הסתיימה!';

    message.textContent =
        'התשובה הנכונה היא מספר ' + correctAnswer;

    sendAnswerButton.disabled = true;

    const allButtons = answersContainer.querySelectorAll('button');

    allButtons.forEach((button, index) => {

        if (index + 1 === correctAnswer) {
            button.classList.add('correct');
        }

        button.disabled = true;
    });
});

socket.on('gameFinished', (results) => {

    clearInterval(countdownInterval);

    document.querySelector('.question-container').style.display = 'none';

    timer.style.display = 'none';

    message.textContent = 'המשחק הסתיים!';

    resultsContainer.style.display = 'block';

    resultsContainer.innerHTML = `
        <h2>🏆 תוצאות המשחק</h2>
        <p>כל הכבוד לכל המשתתפות!</p>
    `;

    const resultsList = document.createElement('div');
    resultsList.className = 'results-list';

    results.forEach((player) => {

        const resultItem = document.createElement('div');

        resultItem.className = 'result-item';

        resultItem.innerHTML = `
            <span class="result-place">${player.place}.</span>
            <span class="result-name"></span>
            <span class="result-score">${player.correctAnswers} תשובות נכונות</span>
        `;

        resultItem.querySelector('.result-name').textContent =
            player.name;

        resultsList.appendChild(resultItem);
    });

    resultsContainer.appendChild(resultsList);
});
