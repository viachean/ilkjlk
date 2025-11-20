
// 1. Get references to the HTML elements
const button = document.getElementById('colorButton');
const body = document.body;


// 2. Function to generate a random hex color code
function getRandomHexColor() {
    // Generate a random number up to FFFFFF (16777215)
    // toString(16) converts the number to its hexadecimal string representation
    let color = Math.floor(Math.random() * 16777215).toString(16);
   
    // Ensure the hex code is exactly 6 characters long by padding with leading zeros if needed
    // e.g., 'ff0' becomes '000ff0'
    return '#' + color.padStart(6, '0');
}


// 3. Function to handle the button click
function changeBackgroundColor() {
    const newColor = getRandomHexColor();
   
    // Update the CSS style property of the body element (DOM Manipulation)
    body.style.backgroundColor = newColor;
   
    console.log(`Background color changed to: ${newColor}`);
}


// 4. Attach the event listener (makes the function run when the event occurs)
button.addEventListener('click', changeBackgroundColor);
