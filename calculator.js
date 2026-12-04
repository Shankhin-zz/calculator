function appendValue(value) {
    document.getElementById("display").value += value;
}

function calculate() {
    var display = document.getElementById("display");
    try {
        display.value = eval(display.value);
    } catch (e) {
        display.value = "Error";
    }
}

function clearDisplay() {
    document.getElementById("display").value = "";
}
