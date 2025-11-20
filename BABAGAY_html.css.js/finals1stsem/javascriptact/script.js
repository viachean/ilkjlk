

// 1. Define an Object to store button state and config
const buttonState = {
    clickCount: 0,
    maxClicks: 5
};


// 2. Function: Update the button text and state
function updateButton() {
    buttonState.clickCount++; // Increment the counter


    // 3. Control Flow: if...else statement
    if (buttonState.clickCount <= buttonState.maxClicks) {
        // String Interpolation (template literal)
        const clicksLeft = buttonState.maxClicks - buttonState.clickCount;
        this.textContent = `Clicked! ${clicksLeft} more to go.`;
        console.log(`Button clicked! Total: ${buttonState.clickCount}`);
    } else {
        this.textContent = "Limit Reached!";
        this.disabled = true; // Disable the button
        console.log("Click limit reached.");
    }
}








// 4. Get the HTML element using its ID
const myBtn = document.getElementById("myButton"); // Uses a 'const' variable


// 5. Add an Event Listener: Binds the updateButton function to the button's click event
myBtn.addEventListener('click', updateButton);

