// script.js
const quizData = [
  {
    question: "What is the capital of France?",
    answers: ["Berlin", "Madrid", "Paris", "Rome"],
    correct: 2
  },
  {
    question: "Which language runs in a web browser?",
    answers: ["Python", "Java", "C++", "JavaScript"],
    correct: 3
  },
  {
    question: "What does CSS stand for?",
    answers: ["Central Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Creative Style System"],
    correct: 1
  }
];

let currentQuestion = 0;
let score = 0; 

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");

function loadQuestion() {
  feedbackEl.textContent = "";
  nextBtn.classList.add("hidden");

  const current = quizData[currentQuestion];
  questionEl.textContent = `${currentQuestion + 1}. ${current.question}`; // Added numbering for a polished look
  answersEl.innerHTML = "";

  current.answers.forEach((answer, index) => {
    const btn = document.createElement("button");
    btn.textContent = answer;
    
    // FIX FOR CSS: CSS ki option-btn class lagayi taaki design sundar dikhe
    btn.classList.add("option-btn"); 
    
    // Passing the button itself to the function to change its color instantly
    btn.onclick = () => selectAnswer(index, btn); 
    answersEl.appendChild(btn);
  });
}

function selectAnswer(index, clickedBtn) {
  const correct = quizData[currentQuestion].correct;
  const buttons = answersEl.querySelectorAll("button");
  
  // Ek baar click karne ke baad saare buttons ko disable karna
  buttons.forEach(btn => btn.disabled = true);

  if (index === correct) {
    score++; 
    feedbackEl.textContent = "✅ Correct!";
    feedbackEl.style.color = "#10b981"; // Soft Green
    
    // INSTANT FEEDBACK: Clicked button ko green class di
    clickedBtn.classList.add("correct"); 
  } else {
    feedbackEl.textContent = "❌ Wrong!";
    feedbackEl.style.color = "#ef4444"; // Soft Red
    
    // INSTANT FEEDBACK: Clicked button ko red kiya aur sahi wale ko green kiya
    clickedBtn.classList.add("wrong");
    buttons[correct].classList.add("correct"); 
  }

  nextBtn.classList.remove("hidden");
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    questionEl.textContent = "Quiz Completed! 🎉";
    answersEl.innerHTML = "";
    
    // End mein total score display karna (Polished styling)
    feedbackEl.style.color = "#1e3a8a"; // Deep Blue text color
    feedbackEl.innerHTML = `Well done!<br><span style="font-size: 24px; font-weight: 800; color: #ec4899;">Your Score: ${score} / ${quizData.length}</span>`;
    nextBtn.classList.add("hidden"); 
  }
});

// Initializing the quiz on page load
loadQuestion();