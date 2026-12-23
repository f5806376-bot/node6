
import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';

const PORT = 3000;
const QUESTION_TIME = 30;

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const server = createServer(app);

const io = new Server(server, {
    cors: {
        origin: '*'
    }
});

const questions = [

    {
        question: 'מי הוציא את בני ישראל ממצרים?',
        answers: [
            'אהרן',
            'משה',
            'יהושע',
            'דוד'
        ],
        correctAnswer: 2
    },

    {
        question: 'מי בנה את בית המקדש הראשון?',
        answers: [
            'דוד המלך',
            'שאול המלך',
            'שלמה המלך',
            'חזקיהו המלך'
        ],
        correctAnswer: 3
    },

    {
        question: 'מי היה המלך הראשון של עם ישראל?',
        answers: [
            'דוד',
            'שלמה',
            'שאול',
            'רחבעם'
        ],
        correctAnswer: 3
    },

    {
        question: 'מי הנהיג את המרד נגד היוונים בתקופת חנוכה?',
        answers: [
            'בר כוכבא',
            'יהודה המכבי',
            'שמעון הצדיק',
            'יוחנן הורקנוס'
        ],
        correctAnswer: 2
    },

    {
        question: 'באיזו שנה נפלה חומת ברלין?',
        answers: [
            '1979',
            '1985',
            '1989',
            '1995'
        ],
        correctAnswer: 3
    },

    {
        question: 'באיזו שנה החלה המהפכה הצרפתית?',
        answers: [
            '1776',
            '1789',
            '1815',
            '1848'
        ],
        correctAnswer: 2
    },

    {
        question: 'באיזו שנה נחת האדם לראשונה על הירח?',
        answers: [
            '1959',
            '1965',
            '1969',
            '1975'
        ],
        correctAnswer: 3
    },

    {
        question: 'באיזו שנה טבעה אוניית הטיטניק?',
        answers: [
            '1905',
            '1912',
            '1920',
            '1931'
        ],
        correctAnswer: 2
    },

    {
        question: 'את נכנסת לחדר חשוך. יש בו נר, מנורת שמן וקמין. יש לך גפרור אחד בלבד. מה תדליקי קודם?',
        answers: [
            'את הנר',
            'את מנורת השמן',
            'את הקמין',
            'את הגפרור'
        ],
        correctAnswer: 4
    },

    {
        question: 'רופא נתן לך 3 כדורים ואמר לקחת כדור אחד בכל חצי שעה. תוך כמה זמן תסיימי לקחת את כל הכדורים?',
        answers: [
            'חצי שעה',
            'שעה',
            'שעה וחצי',
            'שעתיים'
        ],
        correctAnswer: 2
    },

    {
        question: 'בית בנוי במקום שבו כל ארבעת הקירות שלו פונים דרומה. דוב עובר ליד הבית. מה צבע הדוב?',
        answers: [
            'חום',
            'שחור',
            'לבן',
            'אי אפשר לדעת'
        ],
        correctAnswer: 3
    },

    {
        question: 'יש לך 5 תפוחים. חילקת אותם בין 5 חברות, כך שכל אחת קיבלה תפוח אחד, אבל תפוח אחד נשאר בתוך הסל. איך זה אפשרי?',
        answers: [
            'אחת החברות קיבלה את הסל עם התפוח',
            'אחת החברות לא אכלה את התפוח',
            'חתכת תפוח אחד לחצי',
            'נתת תפוח אחד לשתי חברות'
        ],
        correctAnswer: 1
    },

    {
        question: 'כמה פעמים אפשר להחסיר את המספר 5 מהמספר 25?',
        answers: [
            'פעם אחת',
            'חמש פעמים',
            'ארבע פעמים',
            'בלי הגבלה'
        ],
        correctAnswer: 1
    },

    {
        question: 'תרנגול עומד על גג ומטיל ביצה. לאיזה צד תתגלגל הביצה?',
        answers: [
            'ימינה',
            'שמאלה',
            'למטה',
            'תרנגול לא מטיל ביצים'
        ],
        correctAnswer: 4
    },

    {
        question: 'אדם מסתכל על תמונה ואומר: "אין לי אחים ואחיות, אבל אביו של האיש שבתמונה הוא הבן של אבי". מי נמצא בתמונה?',
        answers: [
            'אבא שלו',
            'הבן שלו',
            'אח שלו',
            'הוא עצמו'
        ],
        correctAnswer: 2
    },

    {
        question: 'מה נעשה רטוב יותר ככל שהוא מייבש יותר?',
        answers: [
            'ספוג',
            'מגבת',
            'סבון',
            'נייר'
        ],
        correctAnswer: 2
    },

    {
        question: 'יש שלוש כספות. באחת מהן נמצא פרס, ובשתיים האחרות אין כלום. בחרת בכספת הראשונה. המנחה יודע איפה הפרס, פותח כספת אחרת וריקה, ומציע לך להחליף לכספת השלישית. מה כדאי לעשות?',
        answers: [
            'להישאר – הסיכוי הוא 50%',
            'להחליף – הסיכוי הוא 2/3',
            'אין הבדל – הסיכוי זהה',
            'להישאר – הסיכוי הוא 2/3'
        ],
        correctAnswer: 2
    },

    {
        question: 'אדם צריך להעביר לצד השני של הנהר חתולה, ארנבת וגזר. הסירה יכולה להכיל אותו ועוד פריט אחד בלבד. החתולה תאכל את הארנבת, והארנבת תאכל את הגזר אם יישארו לבד. את מי עליו להעביר ראשון?',
        answers: [
            'את החתולה',
            'את הגזר',
            'את הארנבת',
            'אי אפשר להעביר את כולם'
        ],
        correctAnswer: 3
    },

    {
        question: 'במסיבה יש 100 אנשים. כל אחד לוחץ יד לכל אחד אחר בדיוק פעם אחת. כמה לחיצות ידיים יהיו בסך הכול?',
        answers: [
            '100',
            '990',
            '4,950',
            '10,000'
        ],
        correctAnswer: 3
    },

    {
        question: 'יש 8 כדורים זהים למראה. אחד מהם כבד יותר מהשאר. יש לך מאזניים ואפשר לשקול רק פעמיים. איך תמצאי את הכדור הכבד?',
        answers: [
            'שוקלים 4 מול 4 ואז מחלקים שוב',
            'שוקלים 3 מול 3, ואז בשקילה השנייה מוצאים את הכדור הכבד מתוך הקבוצה המתאימה',
            'שוקלים 2 מול 2 ואז מנחשים',
            'אי אפשר למצוא אותו בשתי שקילות'
        ],
        correctAnswer: 2
    }

];


let players = {};
let currentQuestionIndex = -1;
let currentQuestion = null;
let questionFinished = false;
let answeredPlayers = new Set();
let questionTimer = null;
let questionEndTime = null;


function sendQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex >= questions.length) {
        endGame();
        return;
    }

    currentQuestion = questions[currentQuestionIndex];
    questionFinished = false;
    answeredPlayers = new Set();

    questionEndTime = Date.now() + QUESTION_TIME * 1000;

    io.emit('newQuestion', {
        question: currentQuestion.question,
        answers: currentQuestion.answers,
        questionNumber: currentQuestionIndex + 1,
        totalQuestions: questions.length,
        timeLeft: QUESTION_TIME
    });

    questionTimer = setTimeout(() => {
        finishQuestion();
    }, QUESTION_TIME * 1000);
}

function finishQuestion() {

    if (questionFinished) {
        return;
    }

    questionFinished = true;
    clearTimeout(questionTimer);
    io.emit('correctAnswer', currentQuestion.correctAnswer);

    setTimeout(() => {
        sendQuestion();
    }, 4000);
}

function endGame() {

    const results = Object.values(players)
        .sort((a, b) => b.correctAnswers - a.correctAnswers)
        .map((player, index) => ({
            place: index + 1,
            name: player.name,
            correctAnswers: player.correctAnswers
        }));

    io.emit('gameFinished', results);
}


io.on('connection', (socket) => {

    console.log('A user connected: ' + socket.id);

    socket.on('setName', (name) => {

        const playerName = String(name).trim().slice(0, 20);

        if (!playerName) {
            return;
        }

        players[socket.id] = {
            name: playerName,
            correctAnswers: 0
        };

        console.log('A user joined: ' + playerName);

        if (currentQuestion && !questionFinished) {

            const timeLeft = Math.max(
                0,
                Math.ceil((questionEndTime - Date.now()) / 1000)
            );

            socket.emit('newQuestion', {
                question: currentQuestion.question,
                answers: currentQuestion.answers,
                questionNumber: currentQuestionIndex + 1,
                totalQuestions: questions.length,
                timeLeft: timeLeft
            });
        }
    });


    socket.on('answer', (answer) => {

        if (!players[socket.id]) {
            return;
        }

        if (questionFinished || !currentQuestion) {
            return;
        }

        if (answeredPlayers.has(socket.id)) {
            return;
        }

        const selectedAnswer = Number(answer);

        if (!Number.isInteger(selectedAnswer) ||
            selectedAnswer < 1 ||
            selectedAnswer > 4) {
            return;
        }

        answeredPlayers.add(socket.id);

        const isCorrect =
            selectedAnswer === currentQuestion.correctAnswer;

        if (isCorrect) {
            players[socket.id].correctAnswers++;
        }

        socket.emit('answerReceived', isCorrect);

    });


    socket.on('disconnect', () => {

        console.log('A user disconnected: ' + socket.id);

    });

});

sendQuestion();

server.listen(PORT, () => {
    console.log(`I am running at http://127.0.0.1:${PORT}`);
});
