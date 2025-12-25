const screen = document.getElementById("screen");
const calculator = document.getElementById("calculator");

let lastAnswer = 0;
let shouldClearOnNextNumber = false;
calculator.addEventListener("click", e => {
    if (!e.target.classList.contains("btn")) return;
    handleInput(e.target.innerText.trim());
});

const operators = {
    "+": "+",
    "−": "-",
    "×": "*",
    "÷": "/",
    "EXP": "e"
};

const powers = {
    "x²": x => Math.pow(x, 2),
    "x³": x => Math.pow(x, 3),
    "x⁴": x => Math.pow(x, 4),
    "x⁵": x => Math.pow(x, 5),
    "x⁶": x => Math.pow(x, 6),
    "x⁷": x => Math.pow(x, 7),
    "x⁸": x => Math.pow(x, 8),
    "x⁹": x => Math.pow(x, 9)
};
const unaryFunctions = {
    // Trigonometry (degrees)
    "sin": x => Math.sin(toRad(x)),
    "cos": x => Math.cos(toRad(x)),
    "tan": x => Math.tan(toRad(x)),

    // Inverse trig (degrees)
    "asin": x => toDeg(Math.asin(x)),
    "acos": x => toDeg(Math.acos(x)),
    "atan": x => toDeg(Math.atan(x)),
    "acot": x => toDeg(Math.atan(1 / x)),
    "cotbx": x => toDeg(Math.atan(1 / x)),
    
    // Hyperbolic
    "sinh": x => Math.sinh(x),
    "cosh": x => Math.cosh(x),
    "tanh": x => Math.tanh(x),
    "asinh": x => Math.asinh(x),
    "acosh": x => Math.acosh(x),
    "atanh": x => Math.atanh(x),
    "coth": x => 1 / Math.tanh(x),

    // Logarithms
    "log": x => Math.log10(x),
    "ln": x => Math.log(x),

    // Roots
    "3√": x => Math.cbrt(x)
};

function handleInput(value) {

    // Numbers & decimals
    if (!isNaN(value) || value === ".") {
    if (shouldClearOnNextNumber) {
        screen.value = "";
        shouldClearOnNextNumber = false;
    }

    screen.value += value;
    return;
}

    if (value === "AC") {
        screen.value = "";
        return;
    }

    if (value === "DEL") {
        screen.value = screen.value.slice(0, -1);
        return;
    }

    // Equa
    if (value === "=") {
        calculate();
        return;
    }

    // ANS
    if (value === "ANS") {
        screen.value += lastAnswer;
        return;
    }

    // Constant e
    if (value === "e") {
        screen.value += Math.E;
        return;
    }

    // Operators (+ − × ÷ EXP)
    if (operators[value]) {
        screen.value += operators[value];
        return;
    }

    // Powers (auto compute)
    if (powers[value]) {
        applyUnary(powers[value]);
        return;
    }

    // Unary scientific functions
    if (unaryFunctions[value]) {
        applyUnary(unaryFunctions[value]);
        return;
    }
}

function applyUnary(fn) {
    if (screen.value === "") return;

    try {
        const x = evaluate(screen.value);
        const result = fn(x);
        screen.value = result;
        lastAnswer = result;
        shouldClearOnNextNumber=true;
    } catch {
        screen.value = "Error";
    }
}

function calculate() {
    try {
        lastAnswer = evaluate(screen.value);
        screen.value = lastAnswer;
        shouldClearOnNextNumber=true;
    } catch {
        screen.value = "Error";
    }
}

function evaluate(expr) {
    return Function(`"use strict"; return (${expr})`)();
}

function toRad(deg) {
    return deg * Math.PI / 180;
}

function toDeg(rad) {
    return rad * 180 / Math.PI;
}