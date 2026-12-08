// Get HTML elements
const firstInput = document.getElementById('a');
const secondInput = document.getElementById('b');
const result = document.getElementById('result');
const operations = document.getElementById('operations');

// Function to validate inputs
function getNumbers() {
    const a = firstInput.value.trim();
    const b = secondInput.value.trim();

    if (a === '' || b === '') {
        result.textContent = 'Error: Please enter both numbers.';
        return null;
    }

    const num1 = Number(a);
    const num2 = Number(b);

    if (!Number.isFinite(num1) || !Number.isFinite(num2)) {
        result.textContent = 'Error: Please enter valid numbers.';
        return null;
    }

    return { num1, num2 };
}

// Addition
function add() {
    const numbers = getNumbers();
    if (!numbers) return;

    result.textContent = 'Result: ' + (numbers.num1 + numbers.num2);
}

// Subtraction
function subtract() {
    const numbers = getNumbers();
    if (!numbers) return;

    result.textContent = 'Result: ' + (numbers.num1 - numbers.num2);
}

// Multiplication
function multiply() {
    const numbers = getNumbers();
    if (!numbers) return;

    result.textContent = 'Result: ' + (numbers.num1 * numbers.num2);
}

// Division
function divide() {
    const numbers = getNumbers();
    if (!numbers) return;

    if (numbers.num2 === 0) {
        result.textContent = 'Error: Cannot divide by zero.';
        return;
    }

    result.textContent = 'Result: ' + (numbers.num1 / numbers.num2);
}

// Connect operation buttons
operations.onclick = (e) => {
    const op = e.target.dataset.op;

    switch (op) {
        case '+':
            add();
            break;

        case '-':
            subtract();
            break;

        case '*':
            multiply();
            break;

        case '/':
            divide();
            break;
    }
};