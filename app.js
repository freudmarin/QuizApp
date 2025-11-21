class QuizApp {
    constructor(questions, timePerQuestion = 15) {
        this.questions = this.shuffleArray(questions); // Random order
        this.timePerQuestion = timePerQuestion;
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.timer = null;
        this.remainingTime = this.timePerQuestion;

        // DOM Elements
        this.questionEl = document.getElementById("question");
        this.answersEl = document.getElementById("answers");
        this.nextBtn = document.getElementById("nextBtn");
        this.scoreEl = document.getElementById("score");
        this.highScoreEl = document.getElementById("highScore");
        this.timerEl = document.getElementById("timer");

        // Event listeners
        this.nextBtn.addEventListener("click", () => this.nextQuestion());

        this.showQuestion();
        this.updateHighScore();
    }

    shuffleArray(arr) {
        return arr.sort(() => Math.random() - 0.5);
    }

    showQuestion() {
        clearInterval(this.timer);
        this.remainingTime = this.timePerQuestion;

        const q = this.questions[this.currentQuestionIndex];
        this.questionEl.textContent = q.question;

        this.answersEl.innerHTML = "";
        q.answers.forEach(ans => {
            const btn = document.createElement("button");
            btn.textContent = ans;
            btn.addEventListener("click", () => this.selectAnswer(btn, q.correct));
            this.answersEl.appendChild(btn);
        });

        this.startTimer();
    }

    selectAnswer(btn, correctAnswer) {
        const buttons = this.answersEl.querySelectorAll("button");
        buttons.forEach(b => b.disabled = true);

        clearInterval(this.timer);

        if(btn.textContent === correctAnswer) {
            btn.classList.add("correct");
            this.score++;
        } else {
            btn.classList.add("wrong");
            buttons.forEach(b => {
                if(b.textContent === correctAnswer) b.classList.add("correct");
            });
        }
    }

    nextQuestion() {
        clearInterval(this.timer);

        this.currentQuestionIndex++;
        if(this.currentQuestionIndex < this.questions.length) {
            this.showQuestion();
        } else {
            this.showScore();
        }
    }

    startTimer() {
        this.timerEl.textContent = `Time left: ${this.remainingTime}s`;
        this.timer = setInterval(() => {
            this.remainingTime--;
            this.timerEl.textContent = `Time left: ${this.remainingTime}s`;
            if(this.remainingTime <= 0) {
                clearInterval(this.timer);
                this.disableAnswers();
                this.highlightCorrect();
            }
        }, 1000);
    }

    disableAnswers() {
        const buttons = this.answersEl.querySelectorAll("button");
        buttons.forEach(b => b.disabled = true);
    }

    highlightCorrect() {
        const q = this.questions[this.currentQuestionIndex];
        const buttons = this.answersEl.querySelectorAll("button");
        buttons.forEach(b => {
            if(b.textContent === q.correct) b.classList.add("correct");
        });
    }

    showScore() {
        this.questionEl.textContent = "Quiz Finished!";
        this.answersEl.innerHTML = "";
        this.timerEl.textContent = "";
        this.scoreEl.textContent = `Your score: ${this.score} / ${this.questions.length}`;
        this.updateHighScore();
    }

    updateHighScore() {
        const highScore = Number(localStorage.getItem("highScore")) || 0;
        if(this.score > highScore) {
            localStorage.setItem("highScore", this.score);
        }
        this.highScoreEl.textContent = `High Score: ${Math.max(this.score, highScore)}`
    }
}

// ─── Sample Questions ─────────────────────
const questions = [
    {
        question: "What is the capital of France?",
        answers: ["Paris", "Berlin", "Madrid", "Rome"],
        correct: "Paris"
    },
    {
        question: "Which language runs in a browser?",
        answers: ["Java", "C", "Python", "JavaScript"],
        correct: "JavaScript"
    },
    {
        question: "Which symbol is used for comments in JS?",
        answers: ["//", "/*", "#", "<!--"],
        correct: "//"
    },
    {
        question: "Which one is a JavaScript framework?",
        answers: ["Django", "Laravel", "React", "Rails"],
        correct: "React"
    }
];

// ─── Initialize Quiz ─────────────────────
const app = new QuizApp(questions);