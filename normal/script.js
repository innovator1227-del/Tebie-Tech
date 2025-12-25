const display = document.getElementById("display");
let isresultshowm = false;

function appendValue(value) {
    if (isresultshowm) {
        display.value = "";
        isresultshowm = false;
    }
    display.value += value;
}

function clearDisplay() {
    display.value = "";
    isresultshowm = false;
}

function backspace() {
    display.value = display.value.slice(0, -1);
}

function module() {
    if (isresultshowm) {
        isresultshowm = false;
    }
    display.value += "%";
}

function calculate() {
    try {
        display.value = eval(display.value);
        isresultshowm = true;
    } catch {
        display.value = "Error";
    }
}