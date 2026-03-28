const questions = [
  {
    question: "What does HTML stand for?",
    answers: [
      { text: "Hyper Trainer Marking Language", correct: false },
      { text: "Hyper Text Markup Language", correct: true },
      { text: "Hyper Text Marketing Language", correct: false },
      { text: "Hyper Tool Multi Language", correct: false }
    ]
  },
  {
    question: "Which language is used for styling web pages?",
    answers: [
      { text: "HTML", correct: false },
      { text: "CSS", correct: true },
      { text: "Java", correct: false },
      { text: "Python", correct: false }
    ]
  },
  {
    question: "Which is not a JavaScript framework?",
    answers: [
      { text: "React", correct: false },
      { text: "Angular", correct: false },
      { text: "Vue", correct: false },
      { text: "Django", correct: true }
    ]
  },
  {
    question: "Which is used to connect database in web?",
    answers: [
      { text: "HTML", correct: false },
      { text: "CSS", correct: false },
      { text: "SQL", correct: true },
      { text: "XML", correct: false }
    ]
  },
  {
    question: "Inside which HTML element do we put JavaScript?",
    answers: [
      { text: "<script>", correct: true },
      { text: "<js>", correct: false },
      { text: "<javascript>", correct: false },
      { text: "<code>", correct: false }
    ]
  }
];

let currentQuestionIndex = 0;
let score = 0;
let wrong = 0;
let skipped = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");
const skipBtn = document.getElementById("skip-btn");
const backBtn = document.getElementById("back-btn");

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  wrong = 0;
  skipped = 0;

  // show buttons again
  nextBtn.style.display = "block";
  skipBtn.style.display = "block";
  backBtn.style.display = "block";

  showQuestion();
}

function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];

  questionEl.innerText = `${currentQuestionIndex + 1}/${questions.length}. ${currentQuestion.question}`;

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.innerText = answer.text;
    button.classList.add("answer-btn");
    answersEl.appendChild(button);

    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }

    button.addEventListener("click", selectAnswer);
  });
}

function resetState() {
  nextBtn.style.display = "none";
  answersEl.innerHTML = "";
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const correct = selectedBtn.dataset.correct === "true";

  if (correct) {
    score++;
  } else {
    wrong++;
  }

  Array.from(answersEl.children).forEach(button => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else {
      button.classList.add("wrong");
    }
    button.disabled = true;
  });

  nextBtn.style.display = "block";
}

function showScore() {
  questionEl.innerText = "Quiz Result";

  let total = questions.length;

  // hide quiz buttons
  nextBtn.style.display = "none";
  skipBtn.style.display = "none";
  backBtn.style.display = "none";

  answersEl.innerHTML = `
    <div class="result">
      <div class="bar">
        <span>Correct</span>
        <div class="progress correct-bar" style="width:${(score/total)*100}%">
          ${score}
        </div>
      </div>

      <div class="bar">
        <span>Wrong</span>
        <div class="progress wrong-bar" style="width:${(wrong/total)*100}%">
          ${wrong}
        </div>
      </div>

      <div class="bar">
        <span>Skipped</span>
        <div class="progress skip-bar" style="width:${(skipped/total)*100}%">
          ${skipped}
        </div>
      </div>

      <button id="retry-btn">Try Again</button>
      <button id="submit-btn">Submit</button>
    </div>
  `;

  // Try Again button
  document.getElementById("retry-btn").addEventListener("click", () => {
    startQuiz();
  });

  // Submit button
  document.getElementById("submit-btn").addEventListener("click", () => {
    alert("Quiz submitted successfully!");
  });
}

nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
});

skipBtn.addEventListener("click", () => {
  skipped++;
  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
});

backBtn.addEventListener("click", () => {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    showQuestion();
  }
});

startQuiz();