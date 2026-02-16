let quizData = [];
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = []; // Memorează ce a ales utilizatorul: [index, index, null, ...]

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const scoreEl = document.getElementById("score");
const currentScoreEl = document.getElementById("current-score");
const totalQuestionsEl = document.getElementById("total-questions");

// Butoane noi
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

async function loadQuizData() {
    try {
        const response = await fetch('quizData.json');  
        quizData = await response.json();  
        shuffle(quizData);  
        
        // Inițializăm răspunsurile utilizatorului cu null
        userAnswers = new Array(quizData.length).fill(null);
        
        totalQuestionsEl.textContent = quizData.length;  
        loadQuestion();  
    } catch (error) {
        console.error("Eroare la încărcarea datelor:", error);
    }
}

function loadQuestion() {
    const currentQuestion = quizData[currentQuestionIndex];
    questionEl.textContent = `${currentQuestionIndex + 1}. ${currentQuestion.question}`;

    // Actualizăm starea butoanelor de navigare
    prevBtn.disabled = currentQuestionIndex === 0;
    nextBtn.textContent = currentQuestionIndex === quizData.length - 1 ? "Finalizează" : "Înainte";

    answersEl.innerHTML = "";
    
    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.textContent = option;
        
        // Dacă utilizatorul a răspuns deja la această întrebare
        if (userAnswers[currentQuestionIndex] !== null) {
            highlightButtons(button, index, currentQuestion);
        }

        button.addEventListener("click", () => handleAnswer(index));  
        answersEl.appendChild(button);
    });
}

function highlightButtons(button, index, currentQuestion) {
    const selectedIndex = userAnswers[currentQuestionIndex];
    
    if (index === currentQuestion.answer) {
        button.classList.add("correct"); // Arată varianta corectă
    }
    if (index === selectedIndex && index !== currentQuestion.answer) {
        button.classList.add("wrong"); // Arată ce a ales greșit
    }
    if (index !== selectedIndex && index !== currentQuestion.answer) {
        button.classList.add("fade");
    }
    button.classList.add("disabled");
}

function handleAnswer(selectedIndex) {
    // Dacă s-a răspuns deja, nu mai facem nimic (opțional)
    if (userAnswers[currentQuestionIndex] !== null) return;

    userAnswers[currentQuestionIndex] = selectedIndex;
    loadQuestion(); // Reîncărcăm pentru a aplica clasele CSS (correct/wrong)
    
    updateScore();
}

function updateScore() {
    score = userAnswers.reduce((acc, val, idx) => {
        return val === quizData[idx].answer ? acc + 1 : acc;
    }, 0);
    currentScoreEl.textContent = score;
}

// Navigare
prevBtn.addEventListener("click", () => {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
    }
});

nextBtn.addEventListener("click", () => {
    if (currentQuestionIndex < quizData.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    } else {
        showScore();
    }
});

function showScore() {
    questionEl.style.display = "none";
    answersEl.style.display = "none";
    document.getElementById("navigation").style.display = "none";
    scoreEl.style.display = "block";
    scoreEl.textContent = `Scor final: ${score} din ${quizData.length}!`;
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

loadQuizData();