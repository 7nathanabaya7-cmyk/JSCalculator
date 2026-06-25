//buttons
const oneBtn = document.getElementById("one");
const twoBtn = document.getElementById("two");
const threeBtn = document.getElementById("three");
const fourBtn = document.getElementById("four");
const fiveBtn = document.getElementById("five");
const sixBtn = document.getElementById("six");
const sevenBtn = document.getElementById("seven");
const eightBtn = document.getElementById("eight");
const nineBtn = document.getElementById("nine");
const zeroBtn = document.getElementById("zero");

//other
const decimalBtn = document.getElementById("point");
const equalsBtn = document.getElementById("equals");
const resetBtn = document.querySelector("#reset");

//operations
const plusBtn = document.getElementById("addition");
const minusBtn = document.getElementById("subtraction");
const timesBtn = document.getElementById("multiplication");
const dividedByBtn = document.getElementById("division");

const input = document.querySelector("input");
let num1, num2, operation, result;

input.addEventListener("input", () => {
    input.value = input.value.replace(/[^0-9+\-*/.]/g, "");
});

//Equal
equalsBtn.onclick = function() {
    num1 = parseFloat(num1, undefined);
    num2 = parseFloat(num2, undefined);
    switch (operation) {
        case "+":
            result = num1 + num2;
            break;
        case "-":
            result = num1 - num2;
            break;
        case "*":
            result = num1 * num2;
            break;
        case "/":
            result = num1 / num2;
            break;
    }
    num1 = result;
    console.log(result);
    input.value = result;
}

//Reset Button
resetBtn.onclick = function() {
    num1, num2, result, operation = undefined;
    input.value = null;
}

function clearInput() {
    input.value = "";
}

//Operation Buttons
plusBtn.onclick = function() {
    input.value += "+";
    operation = "+";
    clearInput();
}
minusBtn.onclick = function() {
    input.value += "-";
    operation = "-";
    clearInput();
}
timesBtn.onclick = function() {
    input.value += "*";
    operation = "*";
    clearInput();
}
dividedByBtn.onclick = function() {
    input.value += "/";
    operation = "/";
    clearInput();
}

//Number Buttons
oneBtn.onclick = function() {
    input.value += 1;
    operation === undefined ? num1 = input.value : num2 = input.value;
}
twoBtn.onclick = function() {
    input.value += 2;
    operation === undefined ? num1 = input.value : num2 = input.value;
}
threeBtn.onclick = function() {
    input.value += 3;
    operation === undefined ? num1 = input.value : num2 = input.value;
}
fourBtn.onclick = function() {
    input.value += 4;
    operation === undefined ? num1 = input.value : num2 = input.value;
}
fiveBtn.onclick = function() {
    input.value += 5;
    operation === undefined ? num1 = input.value : num2 = input.value;
}
sixBtn.onclick = function() {
    input.value += 6;
    operation === undefined ? num1 = input.value : num2 = input.value;
}
sevenBtn.onclick = function() {
    input.value += 7;
    operation === undefined ? num1 = input.value : num2 = input.value;
}
eightBtn.onclick = function() {
    input.value += 8;
    operation === undefined ? num1 = input.value : num2 = input.value;
}
nineBtn.onclick = function() {
    input.value += 9;
    operation === undefined ? num1 = input.value : num2 = input.value;
}
zeroBtn.onclick = function() {
    input.value += 0;
    operation === undefined ? num1 = input.value : num2 = input.value;
}
decimalBtn.onclick = function() {
    input.value.includes(".") ? alert("Already as decimal!") : input.value += ".";
}