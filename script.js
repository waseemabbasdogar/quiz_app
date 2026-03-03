// Array of question objects
// Each object contains a question and multiple answer options
const questions = [
  {
    "question": "Who developed the theory of relativity?",
    "answers": [
      { "answer": "Isaac Newton", "correct": false },
      { "answer": "Albert Einstein", "correct": true },
      { "answer": "Galileo Galilei", "correct": false },
      { "answer": "Nikola Tesla", "correct": false }
    ]
  },
  {
    "question": "Which planet is known as the Red Planet?",
    "answers": [
      { "answer": "Venus", "correct": false },
      { "answer": "Mars", "correct": true },
      { "answer": "Jupiter", "correct": false },
      { "answer": "Saturn", "correct": false }
    ]
  },
  {
    "question": "Who painted the Mona Lisa?",
    "answers": [
      { "answer": "Vincent van Gogh", "correct": false },
      { "answer": "Pablo Picasso", "correct": false },
      { "answer": "Leonardo da Vinci", "correct": true },
      { "answer": "Michelangelo", "correct": false }
    ]
  },
  {
    "question": "What is the largest ocean on Earth?",
    "answers": [
      { "answer": "Atlantic Ocean", "correct": false },
      { "answer": "Indian Ocean", "correct": false },
      { "answer": "Arctic Ocean", "correct": false },
      { "answer": "Pacific Ocean", "correct": true }
    ]
  },
  {
    "question": "Which programming language is primarily used for iOS app development?",
    "answers": [
      { "answer": "Java", "correct": false },
      { "answer": "Kotlin", "correct": false },
      { "answer": "Swift", "correct": true },
      { "answer": "C#", "correct": false }
    ]
  }
]

// Selecting DOM elements
const questionElement = document.getElementById("question")
const answerButtons = document.getElementById("answers")
const nextButton = document.getElementById("next-btn")


// State variables
let questionIndex = 0
let score = 0


// Initializes the quiz
function startQuiz() {
    questionIndex = 0
    score = 0

    nextButton.innerHTML = "NEXT"

    showQuestion()
}


// Displays current question and its answers
function showQuestion() {

    resetState()

    let currentQuestion = questions[questionIndex]
    let questionNumber = questionIndex + 1

    // Display question text
    questionElement.innerHTML = questionNumber + ". " + currentQuestion.question

     // Create answer buttons dynamically
    currentQuestion.answers.forEach(option => {
        const button = document.createElement("button")
        button.innerHTML = option.answer
        button.classList.add("btn")
        answerButtons.appendChild(button)

        // Store correct answer in dataset attribute
        if(option.correct){
            button.dataset.correct = option.correct
        }

        button.addEventListener("click", SelectAnswer)
    })
}


// Resets UI state before showing next question
function resetState() {
    nextButton.style.display = "none"
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild)
    }
}


// Handles answer selection
function SelectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true"

    if(isCorrect){
        selectedBtn.classList.add("correct")
        score++
    } else {
        selectedBtn.classList.add("incorrect")
    }

    // Show correct answer & disable all buttons
    Array.from(answerButtons.children).forEach((button) => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct")
        }

        button.disabled = true
    })

    nextButton.style.display = "block"
}


// Displays final score
function showScore() {
    resetState()
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`

    nextButton.innerHTML = "Play Again"
    nextButton.style.display = "block"
}


// Handles next button click logic
function handleNextBtn() {
    questionIndex++
    if(questionIndex < questions.length){
        showQuestion()
    } else {
        showScore()
    }
}


// Event listener for Next button
nextButton.addEventListener("click", () => {
    if(questionIndex < questions.length){
        handleNextBtn()
    } else {
        startQuiz()
    }
})


// Start quiz when page loads
startQuiz()