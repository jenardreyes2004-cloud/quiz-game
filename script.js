// DOM 

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startButton = document.getElementById('start-btn');
const questionText = document.getElementById('question');
const answersContainer = document.getElementById('answer-container');
const currentQuestionSpan = document.getElementById('question-number');
const totalQuestionsSpan = document.getElementById('total-questions');
const scoreSpan = document.getElementById('score');
const finalScoreSpan = document.getElementById('final-score');
const maxScoreSpan = document.getElementById('total-questions-result');
const resultMessage = document.getElementById('result-message');
// FIX: there were two buttons sharing id="restart-btn" (one on the quiz
// screen, one on the results screen). getElementById only ever returns the
// FIRST match, so the results-screen button never had a listener attached.
// Both buttons now share the class "restart-btn" with unique ids, so we grab
// them all here and wire up every one of them below.
const restartButtons = document.querySelectorAll('.restart-btn');
const progressBar = document.getElementById('progress');


const questions = [
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Ag", correct: false },
      { text: "Au", correct: true },
      { text: "Gd", correct: false },
      { text: "Go", correct: false }
    ]
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Jupiter", correct: false },
      { text: "Mars", correct: true },
      { text: "Mercury", correct: false }
    ]
  },
  {
    question: "What is the largest organ in the human body?",
    answers: [
      { text: "Heart", correct: false },
      { text: "Liver", correct: false },
      { text: "Skin", correct: true },
      { text: "Brain", correct: false }
    ]
  },
  {
    question: "What is the speed of light in a vacuum?",
    answers: [
      { text: "300,000 km/s", correct: true },
      { text: "150,000 km/s", correct: false },
      { text: "30,000 km/s", correct: false },
      { text: "3,000 km/s", correct: false }
    ]
  },
  {
    question: "Which gas makes up the largest percentage of Earth's atmosphere?",
    answers: [
      { text: "Oxygen", correct: false },
      { text: "Carbon Dioxide", correct: false },
      { text: "Nitrogen", correct: true },
      { text: "Hydrogen", correct: false }
    ]
  },
  {
    question: "What is the smallest unit of matter that retains the properties of an element?",
    answers: [
      { text: "Cell", correct: false },
      { text: "Atom", correct: true },
      { text: "Electron", correct: false },
      { text: "Molecule", correct: false }
    ]
  },
  {
    question: "Which blood type is known as the universal donor?",
    answers: [
      { text: "A+", correct: false },
      { text: "O-", correct: true },
      { text: "AB+", correct: false },
      { text: "B-", correct: false }
    ]
  },
  {
    question: "What force keeps planets in orbit around the Sun?",
    answers: [
      { text: "Magnetism", correct: false },
      { text: "Gravity", correct: true },
      { text: "Friction", correct: false },
      { text: "Electricity", correct: false }
    ]
  },
  {
    question: "Which branch of science studies living organisms?",
    answers: [
      { text: "Chemistry", correct: false },
      { text: "Biology", correct: true },
      { text: "Physics", correct: false },
      { text: "Geology", correct: false }
    ]
  },
  {
    question: "What is H2O commonly known as?",
    answers: [
      { text: "Hydrogen Peroxide", correct: false },
      { text: "Salt", correct: false },
      { text: "Water", correct: true },
      { text: "Oxygen", correct: false }
    ]
  },
  {
    question: "Which document is considered the highest law of a country?",
    answers: [
      { text: "Statute", correct: false },
      { text: "Constitution", correct: true },
      { text: "Ordinance", correct: false },
      { text: "Treaty", correct: false }
    ]
  },
  {
    question: "What is the primary role of the judicial branch of government?",
    answers: [
      { text: "Create laws", correct: false },
      { text: "Enforce laws", correct: false },
      { text: "Interpret laws", correct: true },
      { text: "Collect taxes", correct: false }
    ]
  },
  {
    question: "Which principle states that no one is above the law?",
    answers: [
      { text: "Separation of Powers", correct: false },
      { text: "Rule of Law", correct: true },
      { text: "Judicial Review", correct: false },
      { text: "Federalism", correct: false }
    ]
  },
  {
    question: "A person accused of a crime is presumed innocent until:",
    answers: [
      { text: "They confess", correct: false },
      { text: "Proven guilty", correct: true },
      { text: "They are arrested", correct: false },
      { text: "A witness testifies", correct: false }
    ]
  },
  {
    question: "What is the purpose of a jury in many legal systems?",
    answers: [
      { text: "Write new laws", correct: false },
      { text: "Determine facts and reach a verdict", correct: true },
      { text: "Represent the government", correct: false },
      { text: "Sentence defendants", correct: false }
    ]
  },
  {
    question: "What is the term for a law passed by a legislature?",
    answers: [
      { text: "Treaty", correct: false },
      { text: "Statute", correct: true },
      { text: "Decree", correct: false },
      { text: "Appeal", correct: false }
    ]
  },
  {
    question: "Which part of a cell contains its genetic material?",
    answers: [
      { text: "Membrane", correct: false },
      { text: "Nucleus", correct: true },
      { text: "Cytoplasm", correct: false },
      { text: "Ribosome", correct: false }
    ]
  },
  {
    question: "Which vitamin is primarily produced when human skin is exposed to sunlight?",
    answers: [
      { text: "Vitamin A", correct: false },
      { text: "Vitamin C", correct: false },
      { text: "Vitamin D", correct: true },
      { text: "Vitamin K", correct: false }
    ]
  },
  {
    question: "Which scientist formulated the three laws of motion?",
    answers: [
      { text: "Albert Einstein", correct: false },
      { text: "Isaac Newton", correct: true },
      { text: "Galileo Galilei", correct: false },
      { text: "Nikola Tesla", correct: false }
    ]
  },
  {
    question: "Which court generally handles the first trial in a legal case?",
    answers: [
      { text: "Supreme Court", correct: false },
      { text: "Trial Court", correct: true },
      { text: "Appeals Court", correct: false },
      { text: "Constitutional Court", correct: false }
    ]
  }
];
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = questions.length;
maxScoreSpan.textContent = questions.length;



startButton.addEventListener("click", startQuiz);
restartButtons.forEach(button => button.addEventListener("click", restartQuiz));

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;

    scoreSpan.textContent = score;

    startScreen.classList.remove("active");
    resultScreen.classList.remove("active");
    quizScreen.classList.add("active");

    progressBar.style.width = "0%";

    showQuestion();
}

function showQuestion() {
    answersDisabled = false;

    const currentQuestion = questions[currentQuestionIndex];

    currentQuestionSpan.textContent = currentQuestionIndex + 1;
    const progressPercentage = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressBar.style.width = progressPercentage + "%";
    questionText.textContent = currentQuestion.question;


    answersContainer.innerHTML = "";

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("answer-btn");


        button.dataset.correct = answer.correct;

        button.addEventListener("click", selectAnswer);

        answersContainer.appendChild(button);
    })

}


function selectAnswer(event) {
    if (answersDisabled) return;

    answersDisabled = true;
    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true";


 Array.from(answersContainer.children).forEach(button => {

    button.disabled = true;

    if (button.dataset.correct === "true") {
        button.classList.add("correct");
    } else if (button === selectedButton) {
        button.classList.add("incorrect");
    }

});
    if (isCorrect) {
        score++;
        scoreSpan.textContent = score;
    }


    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion();
        }else {
            showResult();
        }
    }, 1000);
}

function showResult() {
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");

    finalScoreSpan.textContent = score;
    const percentage = (score / questions.length) * 100;

    if (percentage >= 100) {
        resultMessage.textContent = "You are a genius!";
    }else if (percentage >= 80) {
        resultMessage.textContent = "You are smart!";
    }else if (percentage >= 60) {
        resultMessage.textContent = "You are average!";
    }else if (percentage >= 40) {
        resultMessage.textContent = "You are below average!";
    }else if (percentage >= 20) {
       resultMessage.textContent = "Keep practicing!";
    }else{
      resultMessage.textContent = "Better luck next time!";
    }
}



function restartQuiz() {

    progressBar.style.width = "0%";

    startQuiz();
}
