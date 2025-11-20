// script.js


// 1. QUIZ DATA: General Knowledge Questions
const quizData = [
    {
        question: "Q1: What is the largest planet in our solar system?",
        options: {
            a: "Saturn",
            b: "Jupiter",
            c: "Mars",
            d: "Earth"
        },
        answer: "b"
    },
    {
        question: "Q2: Which city is home to the Colosseum?",
        options: {
            a: "Athens",
            b: "Paris",
            c: "Rome",
            d: "London"
        },
        answer: "c"
    },
    {
        question: "Q3: What is the chemical symbol for gold?",
        options: {
            a: "Ag",
            b: "Fe",
            c: "Au",
            d: "Hg"
        },
        answer: "c"
    },
    {
        question: "Q4: Who painted the Mona Lisa?",
        options: {
            a: "Vincent van Gogh",
            b: "Leonardo da Vinci",
            c: "Pablo Picasso",
            d: "Claude Monet"
        },
        answer: "b"
    },
    {
        question: "Q5: What is the main function of the 'root' directory in a file system (represented by '/')?",
        options: {
            a: "To store system logs.",
            b: "To serve as the top-most directory in the hierarchy.",
            c: "To exclusively hold user accounts.",
            d: "To run executable program files."
        },
        answer: "b"
    }
];


// 2. STATE Variables (Used by JavaScript to track progress)
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;


// 3. DOM Element References (Using document.getElementById)
const questionArea = document.getElementById('question-area');
const submitBtn = document.getElementById('submitBtn');
const nextBtn = document.getElementById('nextBtn');
const resultArea = document.getElementById('result-area');


// 4. FUNCTION to Load the Current Question
function loadQuestion() {
    // Reset buttons and feedback for the new question
    submitBtn.style.display = 'block';
    submitBtn.disabled = true;
    nextBtn.style.display = 'none';
    resultArea.textContent = '';
    selectedAnswer = null;


    if (currentQuestionIndex < quizData.length) {
        const currentQ = quizData[currentQuestionIndex];
        let optionsHtml = '';


        // Generate options using a for...in loop (iterating over the object properties)
        for (const key in currentQ.options) {
            optionsHtml += `
                <div>
                    <input type="radio" id="option${key}" name="answer" value="${key}">
                    <label class="option-label" for="option${key}">${currentQ.options[key]}</label>
                </div>
            `;
        }


        // DOM Manipulation: Inject the question and options into the HTML
        questionArea.innerHTML = `
            <h2>${currentQ.question}</h2>
            <form id="quizForm">${optionsHtml}</form>
        `;
       
        // Add event listener to enable the submit button when an option is selected
        document.querySelectorAll('input[name="answer"]').forEach(radio => {
            radio.addEventListener('change', () => {
                selectedAnswer = radio.value;
                submitBtn.disabled = false;
            });
        });
    } else {
        // All questions answered, show final score
        showResults();
    }
}


// 5. FUNCTION to Check the Answer (Uses Control Flow)
function checkAnswer() {
    if (!selectedAnswer) return;


    const currentQ = quizData[currentQuestionIndex];
    const isCorrect = selectedAnswer === currentQ.answer;


    // Disable inputs and hide submit button
    document.querySelectorAll('input[name="answer"]').forEach(radio => {
        radio.disabled = true;
    });
    submitBtn.style.display = 'none';


    // Apply CSS classes for feedback
    const selectedLabel = document.querySelector(`label[for="option${selectedAnswer}"]`);
    const correctLabel = document.querySelector(`label[for="option${currentQ.answer}"]`);


    if (isCorrect) {
        score++;
        resultArea.textContent = "Correct! General Knowledge Win!";
        selectedLabel.classList.add('correct');
    } else {
        resultArea.textContent = "Incorrect. The correct answer is highlighted in green.";
        selectedLabel.classList.add('incorrect');
        correctLabel.classList.add('correct');
    }
   
    // Show the Next Question button
    nextBtn.style.display = 'block';
}


// 6. FUNCTION to Display Final Results
function showResults() {
    questionArea.innerHTML = `
        <h2>Quiz Complete!</h2>
        <p>You scored ${score} out of ${quizData.length} (${(score/quizData.length * 100).toFixed(0)}%).</p>
    `;
    resultArea.innerHTML = `<p>Thanks for taking the quiz!</p>`;
    nextBtn.style.display = 'none';
}


// 7. EVENT LISTENERS
submitBtn.addEventListener('click', checkAnswer);


nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    loadQuestion(); // Load the next question
});


// 8. INITIALIZATION
loadQuestion();
