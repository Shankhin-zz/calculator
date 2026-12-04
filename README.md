# Ex.No:06 JavaScript Calculator
## Date:04-12-2026
## AIM

To design and develop a simple calculator using HTML, CSS, and JavaScript to perform basic arithmetic operations such as addition, subtraction, multiplication, and division.

## ALGORITHM

1. Create an HTML page to design the calculator interface.
2. Create a display field to show the numbers and calculation results.
3. Create buttons for digits from 0 to 9 and arithmetic operators.
4. Use CSS to arrange and style the calculator buttons and display.
5. Write JavaScript functions to handle button clicks.
6. Store the entered numbers and operators in the calculator display.
7. Use JavaScript to evaluate the arithmetic expression.
8. Display the calculated result on the calculator screen.
9. Provide a clear button to reset the calculator.
10. Test the calculator with different arithmetic operations.

## PROGRAM
```calculator.html```
```
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Simple Calculator</title>
    <link rel="stylesheet" href="calculator.css">
</head>
<body>
    <div class="calculator">
        <input type="text" id="display" readonly placeholder="0">
        <div class="buttons">
            <button onclick="appendValue('7')">7</button>
            <button onclick="appendValue('8')">8</button>
            <button onclick="appendValue('9')">9</button>
            <button class="operator" onclick="appendValue('/')">/</button>

            <button onclick="appendValue('4')">4</button>
            <button onclick="appendValue('5')">5</button>
            <button onclick="appendValue('6')">6</button>
            <button class="operator" onclick="appendValue('*')">*</button>

            <button onclick="appendValue('1')">1</button>
            <button onclick="appendValue('2')">2</button>
            <button onclick="appendValue('3')">3</button>
            <button class="operator" onclick="appendValue('-')">-</button>

            <button onclick="appendValue('0')">0</button>
            <button onclick="appendValue('.')">.</button>
            <button class="equal" onclick="calculate()">=</button>
            <button class="operator" onclick="appendValue('+')">+</button>

            <button class="clear" onclick="clearDisplay()">C (Clear)</button>
        </div>
    </div>

    <script src="calculator.js"></script>
</body>
</html>
```
```calculator.css```
```
body {
    font-family: Arial, sans-serif;
    background-color: #1e293b;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    margin: 0;
}

.calculator {
    background-color: #0f172a;
    padding: 20px;
    border-radius: 14px;
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
    width: 280px;
}

#display {
    width: 100%;
    height: 55px;
    font-size: 24px;
    text-align: right;
    padding: 10px;
    margin-bottom: 15px;
    border: none;
    border-radius: 8px;
    background-color: #e2e8f0;
    color: #0f172a;
    box-sizing: border-box;
}

.buttons {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
}

button {
    padding: 16px;
    font-size: 18px;
    font-weight: bold;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    background-color: #334155;
    color: #ffffff;
}

button:hover {
    background-color: #475569;
}

.operator {
    background-color: #f59e0b;
    color: #0f172a;
}

.operator:hover {
    background-color: #fbbf24;
}

.clear {
    background-color: #ef4444;
    color: #ffffff;
    grid-column: span 4;
}

.clear:hover {
    background-color: #f87171;
}

.equal {
    background-color: #10b981;
    color: #ffffff;
}

.equal:hover {
    background-color: #34d399;
}
```
```calculator.js```
```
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
```




## OUTPUT
```Addition: 25 + 15 = 40```
<img width="1024" height="640" alt="image" src="https://github.com/user-attachments/assets/6cba7192-d8e7-4cb5-9f22-091f7ecdc136" />

```Subtraction: 50 - 18 = 32```
<img width="979" height="873" alt="image" src="https://github.com/user-attachments/assets/e23184b7-32d6-4e71-9a1a-9f403edb367f" />

```Multiplication: 12 * 4 = 48```
<img width="979" height="873" alt="image" src="https://github.com/user-attachments/assets/96b33e6b-052d-4946-94ea-c450edb05616" />

```Division: 84 / 7 = 12```
<img width="979" height="873" alt="image" src="https://github.com/user-attachments/assets/5dae7a40-829e-4436-af78-3967486bb575" />




## RESULT

Thus, a JavaScript-based calculator was successfully designed and developed to perform basic arithmetic operations using HTML, CSS, and JavaScript.


