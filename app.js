var firstNum = Number(prompt("Enter first number"));
var operator = prompt("Enter operator (+, -, *, /)");
var secondNum = Number(prompt("Enter second number"));

var result;

if (operator === "+") {
    result = firstNum + secondNum;

} else if (operator === "-") {
    result = firstNum - secondNum;

} else if (operator === "*") {
    result = firstNum * secondNum;

} else if (operator === "/") {
    result = firstNum / secondNum;

} else {
    document.write("Invalid operator");
}

document.write("Result: " + result);
