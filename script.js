/*
  BASIC CALCULATOR FUNCTIONALITY
  - Button input
  - Keyboard input
  - Error handling
  - Percentage & square root
  - Memory functions
*/

const display = document.getElementById("display");
let memory = 0;   //   memory variable

// MEMORY FUNCTIONS 

// M+ : Add current display value to memory
function memoryAdd() {
    if (display.value === "" || display.value === "Error") {
        alert("Pehle koi number enter karo");
        return;
    }
    memory = memory + parseFloat(display.value);
}

// M- : Subtract current display value from memory
function memorySubtract() {
    if (display.value === "" || display.value === "Error") {
        alert("Pehle koi number enter karo");
        return;
    }
    memory = memory - parseFloat(display.value);
}

// MR : Recall memory
function memoryRecall() {
    display.value = memory;
}

// MC : Clear memory
function memoryClear() {
    memory = 0;
    display.value = "";
}

// BAAKI CALCULATOR FUNCTIONS

// Add value to display
function appendValue(value) {
    display.value += value;
}

// Clear display
function clearDisplay() {
    display.value = "";
}

// Calculate result
function calculate() {
    try {
        if (display.value.includes("/0")) {
            throw "Division by zero";
        }
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

// Percentage
function calculatePercent() {
    try {
        display.value = eval(display.value) / 100;
    } catch {
        display.value = "Error";
    }
}

// Square root
function squareRoot() {
    try {
        const value = eval(display.value);
        if (value < 0) throw "Invalid";
        display.value = Math.sqrt(value);
    } catch {
        display.value = "Error";
    }
}

// Calculate result with error handling
function calculate() {
    try {
        if (display.value.includes("/0")) {
            throw "Division by zero";
        }
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

/* KEYBOARD INPUT HANDLING */
document.addEventListener("keydown", function (event) {
    const key = event.key;

    if (!isNaN(key) || "+-*/.".includes(key)) {
        appendValue(key);
    } 
    else if (key === "Enter") {
        calculate();
    } 
    else if (key === "Backspace") {
        display.value = display.value.slice(0, -1);
    } 
    else if (key === "Escape") {
        clearDisplay();
    }
});