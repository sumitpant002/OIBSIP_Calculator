const display = document.getElementById("display");
const historyDisplay = document.getElementById("history");

function appendValue(value) {

    if(display.value === "Error" || display.value === "Cannot divide by 0"){
        display.value = "";
    }

    display.value += value;
    display.scrollLeft = display.scrollWidth;
}

function clearDisplay() {
    display.value = "";
    historyDisplay.textContent = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
    display.scrollLeft = display.scrollWidth;
}

function calculate() {

    if (display.value === "") {
        return;
    }

    const expression = display.value;

    try {

        const result = eval(expression);

        if (result === Infinity || result === -Infinity) {
            historyDisplay.textContent = expression + " =";
            display.value = "Cannot divide by 0";
            return;
        }

        historyDisplay.textContent = expression + " =";
        display.value = result;

    } catch {

        display.value = "Error";

    }

}

document.addEventListener("keydown", function(e){

    if(!isNaN(e.key) || "+-*/.%".includes(e.key)){
        appendValue(e.key);
    }

    if(e.key === "Enter"){
        e.preventDefault();
        calculate();
    }

    if(e.key === "Backspace"){
        e.preventDefault();
        deleteLast();
    }

    if(e.key === "Escape"){
        clearDisplay();
    }

});

