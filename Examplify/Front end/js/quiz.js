const quizzes = [
  {
    id: "general",
    title: "Final CBT Review",
    description: "Timed mock exam with core questions across subjects.",
    total: 8,
    duration: 45,
    questions: [
      {
        question: "What is the capital of Nigeria?",
        choices: ["Lagos", "Abuja", "Kano", "Port Harcourt"],
        answer: 1
      },
      {
        question: "What does HTML stand for?",
        choices: ["HyperText Machine Language", "HyperText Markup Language", "HighText Markup Language", "HyperTime Markup Language"],
        answer: 1
      },
      {
        question: "Which planet is known as the Red Planet?",
        choices: ["Earth", "Venus", "Mars", "Jupiter"],
        answer: 2
      },
      {
        question: "What is 12 x 11?",
        choices: ["122", "132", "142", "112"],
        answer: 1
      },
      {
        question: "Which element has the chemical symbol O?",
        choices: ["Gold", "Oxygen", "Osmium", "Oganesson"],
        answer: 1
      },
      {
        question: "What is the process of plants making food using sunlight?",
        choices: ["Respiration", "Digestion", "Photosynthesis", "Transpiration"],
        answer: 2
      },
      {
        question: "Which sentence is grammatically correct?",
        choices: ["She don't like apples.", "She doesn't like apples.", "She didn't likes apples.", "She not like apples."],
        answer: 1
      },
      {
        question: "What is the next number in the sequence: 2, 4, 8, 16, ?",
        choices: ["18", "20", "24", "32"],
        answer: 3
      }
    ]
  }
];

const leaderboard = [
  { rank: 1, name: "Daniel Adeoluwa", score: "98%", status: "Top Performer" },
  { rank: 2, name: "Aisha Bello", score: "95%", status: "Rising Star" },
  { rank: 3, name: "Sophia O.", score: "93%", status: "Consistent" },
  { rank: 4, name: "Michael T.", score: "91%", status: "Fast Learner" },
  { rank: 5, name: "Fatima K.", score: "89%", status: "New Challenger" }
];

const state = {
  currentQuiz: quizzes[0],
  currentIndex: 0,
  score: 0,
  timer: null,
  secondsLeft: 45,
  selectedAnswer: null,
  completed: false
};

const getQueryParam = name => {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
};

const saveResults = () => {
  const payload = {
    score: state.score,
    total: state.currentQuiz.questions.length,
    correct: state.score,
    quiz: state.currentQuiz.title,
    timestamp: Date.now()
  };
  localStorage.setItem("examify-last-result", JSON.stringify(payload));
};

const loadQuizList = () => {
  const quizList = document.getElementById("quizList");
  if (!quizList) return;

  quizList.innerHTML = quizzes
    .map(
      quiz => `
      <article class="quiz-card">
        <div>
          <span class="pill">${quiz.total} Questions</span>
          <h3>${quiz.title}</h3>
          <p>${quiz.description}</p>
        </div>
        <div class="actions">
          <a class="secondary-btn" href="quiz-player.html?quiz=${quiz.id}">Start Quiz</a>
          <a class="primary-btn" href="quiz-player.html?quiz=${quiz.id}">Practice</a>
        </div>
      </article>
    `
    )
    .join("");
};

const formatTime = seconds => {
  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
};

const renderQuestion = () => {
  const questionText = document.getElementById("questionText");
  const answerList = document.getElementById("answerList");
  const progressValue = document.getElementById("progressValue");
  const scoreValue = document.getElementById("scoreValue");
  const quizNameLabel = document.getElementById("quizNameLabel");

  if (!questionText || !answerList) return;

  const current = state.currentQuiz.questions[state.currentIndex];
  questionText.textContent = current.question;
  quizNameLabel.textContent = state.currentQuiz.title;
  progressValue.textContent = `${state.currentIndex + 1} / ${state.currentQuiz.questions.length}`;
  scoreValue.textContent = state.score;

  answerList.innerHTML = current.choices
    .map((choice, index) => `
      <button type="button" class="answer-option" data-choice="${index}">
        ${choice}
      </button>
    `)
    .join("");

  document.querySelectorAll(".answer-option").forEach(button => {
    button.addEventListener("click", () => selectAnswer(Number(button.dataset.choice), button));
  });
};

const updateTimer = () => {
  const timerValue = document.getElementById("timerValue");
  if (!timerValue) return;
  timerValue.textContent = formatTime(state.secondsLeft);
};

const startTimer = () => {
  const duration = parseInt(getQueryParam("duration")) || state.currentQuiz.duration;
  state.secondsLeft = duration;
  updateTimer();
  if (state.timer) clearInterval(state.timer);
  state.timer = setInterval(() => {
    state.secondsLeft -= 1;
    updateTimer();
    if (state.secondsLeft <= 0) {
      clearInterval(state.timer);
      nextQuestion();
    }
  }, 1000);
};

const selectAnswer = (choiceIndex, button) => {
  if (state.completed) return;
  state.selectedAnswer = choiceIndex;
  document.querySelectorAll(".answer-option").forEach(element => element.classList.remove("selected"));
  button.classList.add("selected");
};

const showAnswerFeedback = () => {
  const current = state.currentQuiz.questions[state.currentIndex];
  document.querySelectorAll(".answer-option").forEach(button => {
    const index = Number(button.dataset.choice);
    button.classList.remove("selected");
    if (index === current.answer) {
      button.classList.add("correct");
    } else if (index === state.selectedAnswer) {
      button.classList.add("incorrect");
    }
    button.disabled = true;
  });
};

const nextQuestion = () => {
  if (state.selectedAnswer === state.currentQuiz.questions[state.currentIndex].answer) {
    state.score += 1;
  }
  showAnswerFeedback();
  state.completed = true;

  setTimeout(() => {
    state.completed = false;
    state.selectedAnswer = null;
    state.currentIndex += 1;
    if (state.currentIndex >= state.currentQuiz.questions.length) {
      saveResults();
      window.location.href = "results.html";
      return;
    }
    renderQuestion();
    startTimer();
  }, 700);
};

const skipQuestion = () => {
  state.selectedAnswer = null;
  state.currentIndex += 1;
  if (state.currentIndex >= state.currentQuiz.questions.length) {
    saveResults();
    window.location.href = "results.html";
    return;
  }
  renderQuestion();
  startTimer();
};

const bindQuizControls = () => {
  document.getElementById("nextBtn")?.addEventListener("click", nextQuestion);
  document.getElementById("skipBtn")?.addEventListener("click", skipQuestion);
  document.getElementById("prevBtn")?.addEventListener("click", () => {
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      renderQuestion();
      startTimer();
    }
  });
};

const initializeQuizPlayer = () => {
  const quizId = getQueryParam("quiz") || "general";
  const quiz = quizzes.find(item => item.id === quizId) || quizzes[0];
  state.currentQuiz = quiz;
  loadQuizDetails();
  renderQuestion();
  bindQuizControls();
  startTimer();
};

const loadQuizDetails = () => {
  const quizNameLabel = document.getElementById("quizNameLabel");
  if (quizNameLabel) quizNameLabel.textContent = state.currentQuiz.title;
};

const initializeResults = () => {
  const result = JSON.parse(localStorage.getItem("examify-last-result") || "null");
  if (!result) return;
  document.getElementById("finalScore").textContent = `${result.score} / ${result.total}`;
  document.getElementById("correctCount").textContent = result.correct;
  document.getElementById("questionCount").textContent = result.total;
  document.getElementById("resultMessage").textContent = result.score === result.total ? "Perfect score! You're ready for the exam." : "Well done! Keep practicing to improve your rank.";

  const achievements = [
    "Fast Finisher",
    "Accuracy Ace",
    "Quiz Starter"
  ];
  const achievementList = document.getElementById("achievementList");
  if (achievementList) {
    achievementList.innerHTML = achievements.map(name => `<span class="pill">${name}</span>`).join("");
  }
};

const initializeProfile = () => {
  document.getElementById("settingsForm")?.addEventListener("submit", event => {
    event.preventDefault();
    alert("Profile settings saved successfully.");
  });
};

const initializeLeaderboard = () => {
  const table = document.querySelector(".leaderboard-card");
  if (!table) return;
  // Static leaderboard is already defined in HTML.
};

window.addEventListener("DOMContentLoaded", () => {
  loadQuizList();
  if (document.getElementById("quizNameLabel")) {
    initializeQuizPlayer();
  }
  if (document.getElementById("finalScore")) {
    initializeResults();
  }
  initializeProfile();
  initializeLeaderboard();
});