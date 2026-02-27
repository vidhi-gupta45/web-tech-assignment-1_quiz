// =============================
// LOAD QUESTIONS (Admin Managed)
// =============================

let quizData = JSON.parse(localStorage.getItem("quizData")) || [
  {
    question: "Which language is used to structure web pages?",
    options: ["CSS", "HTML", "Java", "Python"],
    answer: 1,
    explanation: "HTML is used to create and structure web pages."
  },
  {
    question: "Which technology is used to style web pages?",
    options: ["JavaScript", "HTML", "CSS", "SQL"],
    answer: 2,
    explanation: "CSS is used to style and design web pages."
  },
  {
    question: "Which of the following is used to make web pages interactive?",
    options: ["HTML", "CSS", "JavaScript", "XML"],
    answer: 2,
    explanation: "JavaScript adds interactivity to web pages."
  },
  {
    question: "What does URL stand for?",
    options: [
      "Uniform Resource Locator",
      "Universal Resource Link",
      "Uniform Reference Link",
      "Unified Resource Location"
    ],
    answer: 0,
    explanation: "URL stands for Uniform Resource Locator."
  },
  {
    question: "Which protocol is secure?",
    options: ["HTTP", "FTP", "HTTPS", "SMTP"],
    answer: 2,
    explanation: "HTTPS is the secure version of HTTP."
  },
  {
    question: "Which HTML tag is used to create a hyperlink?",
    options: ["<link>", "<a>", "<href>", "<url>"],
    answer: 1,
    explanation: "The <a> tag is used to create hyperlinks."
  },
  {
    question: "Which of the following is a frontend technology?",
    options: ["Node.js", "MySQL", "CSS", "PHP"],
    answer: 2,
    explanation: "CSS is a frontend technology used for styling."
  },
  {
    question: "Which method is used to send data securely in a form?",
    options: ["GET", "POST", "FETCH", "PUSH"],
    answer: 1,
    explanation: "POST method is more secure than GET for sending data."
  },
  {
    question: "Which property is used in CSS to change text color?",
    options: ["font-color", "text-color", "color", "background-color"],
    answer: 2,
    explanation: "The 'color' property changes the text color in CSS."
  },
  {
    question: "Which of the following is a web browser?",
    options: ["Linux", "Windows", "Chrome", "Python"],
    answer: 2,
    explanation: "Google Chrome is a web browser."
  }
];

// =============================
// VARIABLES
// =============================

let currentQuestion = 0;
let score = 0;
let selected = null;
let answered = false;

// =============================
// SCREEN REFERENCES
// =============================

const homeScreen = document.getElementById("home-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const adminScreen = document.getElementById("admin-screen");

// =============================
// ELEMENT REFERENCES
// =============================

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const scoreText = document.getElementById("scoreText");

// =============================
// BUTTON EVENTS
// =============================

document.getElementById("startQuizBtn").onclick = startQuiz;
document.getElementById("adminLoginBtn").onclick = adminLogin;
document.getElementById("submitBtn").onclick = submitAnswer;
document.getElementById("restartBtn").onclick = goHome;
document.getElementById("adminBackBtn").onclick = goHome;
document.getElementById("saveQuestionsBtn").onclick = saveQuestions;

// =============================
// START QUIZ
// =============================

function startQuiz() {
  homeScreen.style.display = "none";
  quizScreen.style.display = "block";
  resultScreen.style.display = "none";
  adminScreen.style.display = "none";

  currentQuestion = 0;
  score = 0;
  loadQuestion();
}

// =============================
// LOAD QUESTION
// =============================

function loadQuestion() {
  selected = null;
  answered = false;
  feedbackEl.textContent = "";

  const q = quizData[currentQuestion];
  questionEl.textContent = `Q${currentQuestion + 1}. ${q.question}`;
  optionsEl.innerHTML = "";

  q.options.forEach((opt, index) => {
    const btn = document.createElement("button");
    btn.textContent = opt;

    btn.onclick = () => {
      if (answered) return;

      // Remove previous selection
      document.querySelectorAll(".options button")
        .forEach(b => b.classList.remove("selected"));

      btn.classList.add("selected");
      selected = index;
    };

    optionsEl.appendChild(btn);
  });
}

// =============================
// SUBMIT ANSWER
// =============================

function submitAnswer() {

  if (selected === null) {
    alert("Please select an option!");
    return;
  }

  if (answered) return;

  answered = true;

  const q = quizData[currentQuestion];
  const buttons = document.querySelectorAll(".options button");

  // Disable further clicking
  buttons.forEach(btn => btn.disabled = true);

  if (selected === q.answer) {
    score++;
    buttons[selected].classList.add("correct");
    feedbackEl.textContent = "✅ Correct! " + q.explanation;
  } else {
    buttons[selected].classList.add("wrong");
    buttons[q.answer].classList.add("correct");
    feedbackEl.textContent = "❌ Wrong! " + q.explanation;
  }

  // Move to next question after delay
  setTimeout(() => {
    currentQuestion++;

    if (currentQuestion < quizData.length) {
      loadQuestion();
    } else {
      showResult();
    }

  }, 1500);
}

// =============================
// SHOW RESULT
// =============================

function showResult() {
  quizScreen.style.display = "none";
  resultScreen.style.display = "block";

  scoreText.textContent =
    `🎉 Your Score: ${score} / ${quizData.length}`;
}

// =============================
// GO BACK TO HOME
// =============================

function goHome() {
  quizScreen.style.display = "none";
  resultScreen.style.display = "none";
  adminScreen.style.display = "none";
  homeScreen.style.display = "block";
}

// =============================
// ADMIN LOGIN
// =============================

function adminLogin() {
  const pass = prompt("Enter admin password:");

  if (pass === "admin123") {
    homeScreen.style.display = "none";
    adminScreen.style.display = "block";

    document.getElementById("questionEditor").value =
      JSON.stringify(quizData, null, 2);

  } else {
    alert("Incorrect password!");
  }
}

// =============================
// SAVE QUESTIONS (ADMIN)
// =============================

function saveQuestions() {
  try {
    const updatedData = JSON.parse(
      document.getElementById("questionEditor").value
    );

    quizData = updatedData;
    localStorage.setItem("quizData", JSON.stringify(quizData));

    alert("Questions Updated Successfully!");

  } catch {
    alert("Invalid JSON Format!");
  }
}