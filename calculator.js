const display = document.getElementById('display');
let currentInput = '0';
let shouldResetDisplay = false;

function updateDisplay() {
    // Replace standard computer symbols with elegant math operators for the UI
    let formattedInput = currentInput
        .replace(/\*/g, ' × ')
        .replace(/\//g, ' ÷ ')
        .replace(/\+/g, ' + ')
        .replace(/\-/g, ' − ');
    
    display.innerText = formattedInput;
}

function appendNumber(number) {
    if (currentInput === '0' || shouldResetDisplay) {
        currentInput = number;
        shouldResetDisplay = false;
    } else {
        currentInput += number;
    }
    updateDisplay();
}

function appendOperator(operator) {
    if (shouldResetDisplay) shouldResetDisplay = false;
    
    // Prevent entering consecutive operators
    const lastChar = currentInput.slice(-1);
    if (['+', '-', '*', '/', '%'].includes(lastChar)) {
        currentInput = currentInput.slice(0, -1) + operator;
    } else {
        currentInput += operator;
    }
    updateDisplay();
}

function clearDisplay() {
    currentInput = '0';
    updateDisplay();
}

function deleteLast() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

function calculate() {
    try {
        // Safeguard against trailing operators before running evaluation
        const lastChar = currentInput.slice(-1);
        if (['+', '-', '*', '/'].includes(lastChar)) {
            currentInput = currentInput.slice(0, -1);
        }

        // Evaluate string using clean Function compilation
        let result = new Function(`return ${currentInput}`)();

        // Constrain runaway decimals to 4 points maximum so UI styling doesn't break
        if (result % 1 !== 0) {
            result = parseFloat(result.toFixed(4));
        }

        currentInput = String(result);
        shouldResetDisplay = true;
        updateDisplay();
    } catch (error) {
        display.innerText = "Error";
        currentInput = '0';
        shouldResetDisplay = true;
    }
}