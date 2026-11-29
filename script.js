const QUESTIONS = [
  {
    category: "SCIENCE",
    question: "Which planet in our solar system has the most moons?",
    options: ["Jupiter", "Saturn", "Uranus", "Neptune"],
    answerIndex: 1,
  },
  {
    category: "GEOGRAPHY",
    question: "What is the smallest independent country in the world by land area?",
    options: ["Monaco", "San Marino", "Vatican City", "Liechtenstein"],
    answerIndex: 2,
  },
  {
    category: "TECHNOLOGY",
    question: "In computing, what does HTTP stand for?",
    options: [
      "HyperText Transfer Protocol",
      "High Transmission Text Process",
      "Hyperlink Tracking Terminal Protocol",
      "Host Transfer Transport Path",
    ],
    answerIndex: 0,
  },
  {
    category: "HISTORY",
    question: "In which year did the Berlin Wall fall?",
    options: ["1985", "1987", "1989", "1991"],
    answerIndex: 2,
  },
  {
    category: "LITERATURE",
    question: "Who wrote the dystopian novel '1984'?",
    options: ["Aldous Huxley", "Ray Bradbury", "George Orwell", "H.G. Wells"],
    answerIndex: 2,
  },
  {
    category: "CHEMISTRY",
    question: "What is the chemical symbol for Gold?",
    options: ["Gd", "Go", "Ag", "Au"],
    answerIndex: 3,
  },
  {
    category: "GEOGRAPHY",
    question: "Which river is the longest in South America?",
    options: ["Orinoco", "Amazon", "Parana", "Sao Francisco"],
    answerIndex: 1,
  },
  {
    category: "BIOLOGY",
    question: "Which organelle is known as the powerhouse of the cell?",
    options: ["Nucleus", "Ribosome", "Mitochondrion", "Golgi apparatus"],
    answerIndex: 2,
  },
  {
    category: "ASTRONOMY",
    question: "Approximately how long does light from the Sun take to reach Earth?",
    options: ["8 seconds", "8 minutes", "8 hours", "8 days"],
    answerIndex: 1,
  },
  {
    category: "ART & CULTURE",
    question: "Who painted 'The Starry Night' in 1889?",
    options: ["Claude Monet", "Pablo Picasso", "Vincent van Gogh", "Paul Cezanne"],
    answerIndex: 2,
  },
  {
    category: "MUSIC",
    question: "How many strings does a standard concert violin have?",
    options: ["4", "5", "6", "8"],
    answerIndex: 0,
  },
  {
    category: "SPORTS",
    question: "Which country won the first-ever FIFA World Cup in 1930?",
    options: ["Brazil", "Argentina", "Italy", "Uruguay"],
    answerIndex: 3,
  },
  {
    category: "MATHEMATICS",
    question: "What is the only even prime number?",
    options: ["0", "2", "4", "6"],
    answerIndex: 1,
  },
  {
    category: "MYTHOLOGY",
    question: "In Greek mythology, who is the god of the sea?",
    options: ["Zeus", "Hades", "Poseidon", "Apollo"],
    answerIndex: 2,
  },
  {
    category: "ECONOMICS",
    question: "What is the official currency of Japan?",
    options: ["Yuan", "Won", "Yen", "Ringgit"],
    answerIndex: 2,
  },
  {
    category: "ANATOMY",
    question: "Which is the largest internal organ in the human body?",
    options: ["Heart", "Liver", "Kidney", "Lungs"],
    answerIndex: 1,
  },
  {
    category: "ARCHITECTURE",
    question: "In which city is the ancient monument Petra located?",
    options: ["Cairo", "Athens", "Ma'an (Jordan)", "Istanbul"],
    answerIndex: 2,
  },
  {
    category: "CINEMA",
    question: "Which 2019 South Korean film became the first non-English language movie to win the Oscar for Best Picture?",
    options: ["Oldboy", "Parasite", "Minari", "Train to Busan"],
    answerIndex: 1,
  },
  {
    category: "LANGUAGE",
    question: "Which language has the most native speakers in the world?",
    options: ["English", "Spanish", "Mandarin Chinese", "Hindi"],
    answerIndex: 2,
  },
  {
    category: "FOOD & CULTURE",
    question: "From which plant is chocolate primarily made?",
    options: ["Coffee bean", "Cacao bean", "Vanilla pod", "Carob pod"],
    answerIndex: 1,
  },
];

const OPTION_KEYS = ["A", "B", "C", "D"];
const RING_CIRCUMFERENCE = 2 * Math.PI * 52;

const state = {
  currentIndex: 0,
  score: 0,
  answered: false,
  history: [],
};

const startView = document.getElementById("startView");
const quizView = document.getElementById("quizView");
const resultsView = document.getElementById("resultsView");

const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");

const progressText = document.getElementById("progressText");
const liveScore = document.getElementById("liveScore");
const progressFill = document.getElementById("progressFill");
const categoryBadge = document.getElementById("categoryBadge");
const questionCounter = document.getElementById("questionCounter");
const questionText = document.getElementById("questionText");
const optionsList = document.getElementById("optionsList");
const feedbackBar = document.getElementById("feedbackBar");
const feedbackIcon = document.getElementById("feedbackIcon");
const feedbackText = document.getElementById("feedbackText");

const scoreRingFill = document.getElementById("scoreRingFill");
const percentageValue = document.getElementById("percentageValue");
const finalScoreValue = document.getElementById("finalScoreValue");
const accuracyValue = document.getElementById("accuracyValue");
const performanceNote = document.getElementById("performanceNote");
const reviewList = document.getElementById("reviewList");

function showView(viewToShow) {
  [startView, quizView, resultsView].forEach((view) => {
    const isTarget = view === viewToShow;
    view.hidden = !isTarget;
    view.classList.toggle("active", isTarget);
  });
}

function updateTopBar() {
  const currentNum = state.currentIndex + 1;
  const padded = String(Math.min(currentNum, QUESTIONS.length)).padStart(2, "0");
  progressText.textContent = `${padded} / ${QUESTIONS.length}`;
  liveScore.textContent = String(state.score);
}

function renderQuestion() {
  const item = QUESTIONS[state.currentIndex];
  state.answered = false;

  updateTopBar();

  const progressPct = (state.currentIndex / QUESTIONS.length) * 100;
  progressFill.style.width = `${progressPct}%`;

  categoryBadge.textContent = item.category;
  questionCounter.textContent = `Question ${state.currentIndex + 1} of ${QUESTIONS.length}`;
  questionText.textContent = item.question;

  feedbackBar.hidden = true;
  feedbackBar.className = "feedback-bar";
  nextBtn.disabled = true;
  nextBtn.innerHTML =
    state.currentIndex === QUESTIONS.length - 1
      ? 'View Results <span class="btn-arrow" aria-hidden="true">&rarr;</span>'
      : 'Next Question <span class="btn-arrow" aria-hidden="true">&rarr;</span>';

  optionsList.innerHTML = "";
  item.options.forEach((optionText, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", "false");
    btn.dataset.index = String(idx);

    const keySpan = document.createElement("span");
    keySpan.className = "option-key";
    keySpan.textContent = OPTION_KEYS[idx];

    const labelSpan = document.createElement("span");
    labelSpan.textContent = optionText;

    btn.appendChild(keySpan);
    btn.appendChild(labelSpan);
    btn.addEventListener("click", () => selectOption(idx));
    optionsList.appendChild(btn);
  });
}

function selectOption(selectedIndex) {
  if (state.answered) return;
  state.answered = true;

  const item = QUESTIONS[state.currentIndex];
  const isCorrect = selectedIndex === item.answerIndex;

  if (isCorrect) {
    state.score += 1;
    liveScore.textContent = String(state.score);
  }

  state.history.push({
    question: item.question,
    isCorrect,
  });

  const buttons = optionsList.querySelectorAll(".option-btn");
  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === selectedIndex) {
      btn.setAttribute("aria-checked", "true");
    }
    if (idx === item.answerIndex) {
      btn.classList.add("is-correct");
    } else if (idx === selectedIndex && !isCorrect) {
      btn.classList.add("is-incorrect");
    }
  });

  feedbackBar.hidden = false;
  feedbackBar.classList.add(isCorrect ? "is-correct" : "is-incorrect");
  feedbackIcon.textContent = isCorrect ? "✓" : "✕";
  feedbackText.textContent = isCorrect
    ? "Correct! +1 point."
    : `Incorrect. The correct answer is "${item.options[item.answerIndex]}".`;

  nextBtn.disabled = false;
}

function showResults() {
  progressFill.style.width = "100%";
  showView(resultsView);

  const total = QUESTIONS.length;
  const percentage = Math.round((state.score / total) * 100);

  percentageValue.textContent = `${percentage}%`;
  finalScoreValue.textContent = `${state.score} / ${total}`;
  accuracyValue.textContent = `${percentage}%`;

  const offset = RING_CIRCUMFERENCE * (1 - percentage / 100);
  requestAnimationFrame(() => {
    scoreRingFill.style.strokeDashoffset = String(offset);
  });

  if (percentage >= 90) {
    performanceNote.textContent = "Outstanding command of general knowledge.";
  } else if (percentage >= 70) {
    performanceNote.textContent = "Strong performance across multiple subjects.";
  } else if (percentage >= 50) {
    performanceNote.textContent = "Solid foundation with room to sharpen a few areas.";
  } else {
    performanceNote.textContent = "Good warm-up—give it another run to boost your score.";
  }

  reviewList.innerHTML = "";
  state.history.forEach((entry, idx) => {
    const row = document.createElement("div");
    row.className = "review-item";

    const qSpan = document.createElement("span");
    qSpan.className = "review-q";
    qSpan.textContent = `${idx + 1}. ${entry.question}`;

    const statusSpan = document.createElement("span");
    statusSpan.className = `review-status ${entry.isCorrect ? "is-correct" : "is-incorrect"}`;
    statusSpan.textContent = entry.isCorrect ? "CORRECT" : "MISSED";

    row.appendChild(qSpan);
    row.appendChild(statusSpan);
    reviewList.appendChild(row);
  });
}

function startQuiz() {
  state.currentIndex = 0;
  state.score = 0;
  state.answered = false;
  state.history = [];
  scoreRingFill.style.strokeDashoffset = String(RING_CIRCUMFERENCE);
  showView(quizView);
  renderQuestion();
}

startBtn.addEventListener("click", startQuiz);
restartBtn.addEventListener("click", startQuiz);

nextBtn.addEventListener("click", () => {
  if (!state.answered) return;
  if (state.currentIndex < QUESTIONS.length - 1) {
    state.currentIndex += 1;
    renderQuestion();
  } else {
    showResults();
  }
});

document.addEventListener("keydown", (event) => {
  if (quizView.hidden) return;

  const keyMap = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
  const lower = event.key.toLowerCase();

  if (lower in keyMap && !state.answered) {
    selectOption(keyMap[lower]);
  } else if (event.key === "Enter" && state.answered && !nextBtn.disabled) {
    nextBtn.click();
  }
});
