// script.js (Basic integration check)


// 1. Get a reference to the submit button
const submitButton = document.getElementById('submitBtn');


// 2. Define a simple handler function
function quizStartHandler() {
    // This confirms the JS is working and interacting with the DOM
    alert("Quiz has started! The actual questions are below this code block.");
   
    // In a real application, you would load the first question here.
}


// 3. Attach the event listener
submitButton.addEventListener('click', quizStartHandler);



