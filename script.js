const quizData = [
  {
    question: "What is the capital of France?",
    options: ["Paris", "London", "Berlin", "Madrid"],
    answer: "Paris"
  },
  {
    question: "What is 5 + 7?",
    options: ["10", "12", "13", "11"],
    answer: "12"
  },
  {
    question: "Which language runs in the browser?",
    options: ["Python", "C++", "JavaScript", "Java"],
    answer: "JavaScript"
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    answer: "Mars"
  },
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlink and Text Markup Language", "Home Tool Markup Language"],
    answer: "Hyper Text Markup Language"
  }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");
const scoreEl = document.getElementById("score");
const totalEl = document.getElementById("total");
const restartBtn = document.getElementById("restartBtn");

function loadQuestion() {
  const q = quizData[currentQuestion];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";

  q.options.forEach(option => {
    const button = document.createElement("button");
    button.textContent = option;
    button.className = "option-btn";
    button.addEventListener("click", () => selectOption(option));
    optionsEl.appendChild(button);
  });
}

function selectOption(selected) {
  const correct = quizData[currentQuestion].answer;
  if (selected === correct) score++;
  
  // disable all buttons
  Array.from(optionsEl.children).forEach(btn => btn.disabled = true);

  currentQuestion++;
  if (currentQuestion < quizData.length) {
    nextBtn.style.display = "block";
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById("quiz").classList.add("hidden");
  resultEl.classList.remove("hidden");
  scoreEl.textContent = score;
  totalEl.textContent = quizData.length;
}

nextBtn.addEventListener("click", () => {
  nextBtn.style.display = "none";
  loadQuestion();
});

restartBtn.addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  resultEl.classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");
  loadQuestion();
  nextBtn.style.display = "none";
});

// Initialize first question
loadQuestion();
nextBtn.style.display = "none";
