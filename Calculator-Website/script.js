"use strict";

const display = document.querySelector("#display");
const expression = document.querySelector("#expression");
const message = document.querySelector("#message");
const keypad = document.querySelector(".keypad");

const operatorSymbols = {
  "+": "+",
  "-": "−",
  "*": "×",
  "/": "÷",
};

let currentInput = "0";
let accumulator = null;
let pendingOperator = null;
let waitingForOperand = false;
let justEvaluated = false;
let previousExpression = "";

function render() {
  display.textContent = currentInput;
  expression.textContent = previousExpression || "\u00a0";
}

function showError(text) {
  message.textContent = text;
}

function clearMessage() {
  message.textContent = "\u00a0";
}

function resetCalculator() {
  currentInput = "0";
  accumulator = null;
  pendingOperator = null;
  waitingForOperand = false;
  justEvaluated = false;
  previousExpression = "";
  clearMessage();
  render();
}

function inputDigit(digit) {
  clearMessage();
  if (waitingForOperand || justEvaluated) {
    currentInput = digit;
    waitingForOperand = false;
    justEvaluated = false;
    if (!pendingOperator) previousExpression = "";
  } else if (currentInput.replace("-", "").replace(".", "").length < 15) {
    currentInput = currentInput === "0" ? digit : currentInput + digit;
  }
  render();
}

function inputDecimal() {
  clearMessage();
  if (waitingForOperand || justEvaluated) {
    currentInput = "0.";
    waitingForOperand = false;
    justEvaluated = false;
    if (!pendingOperator) previousExpression = "";
  } else if (!currentInput.includes(".")) {
    currentInput += ".";
  }
  render();
}

function calculate(left, right, operator) {
  switch (operator) {
    case "+":
      return left + right;
    case "-":
      return left - right;
    case "*":
      return left * right;
    case "/":
      return right === 0 ? null : left / right;
    default:
      return null;
  }
}

function formatNumber(number) {
  if (!Number.isFinite(number)) return null;
  const rounded = Number.parseFloat(number.toPrecision(12));
  return Object.is(rounded, -0) ? "0" : String(rounded);
}

function inputOperator(operator) {
  clearMessage();
  const value = Number(currentInput);

  if (pendingOperator && !waitingForOperand) {
    const result = calculate(accumulator, value, pendingOperator);
    if (result === null || !Number.isFinite(result)) {
      showError(pendingOperator === "/" && value === 0 ? "Cannot divide by zero" : "Result is out of range");
      return;
    }
    accumulator = result;
    currentInput = formatNumber(result);
  } else {
    accumulator = value;
  }

  pendingOperator = operator;
  waitingForOperand = true;
  justEvaluated = false;
  previousExpression = `${currentInput} ${operatorSymbols[operator]}`;
  render();
}

function evaluate() {
  if (!pendingOperator || accumulator === null || waitingForOperand) return;

  const left = accumulator;
  const right = Number(currentInput);
  const operator = pendingOperator;
  const result = calculate(left, right, operator);

  if (result === null || !Number.isFinite(result)) {
    showError(operator === "/" && right === 0 ? "Cannot divide by zero" : "Result is out of range");
    return;
  }

  const formattedResult = formatNumber(result);
  previousExpression = `${formatNumber(left)} ${operatorSymbols[operator]} ${formatNumber(right)} =`;
  currentInput = formattedResult;
  accumulator = null;
  pendingOperator = null;
  waitingForOperand = true;
  justEvaluated = true;
  clearMessage();
  render();
}

function changeSign() {
  clearMessage();
  if (Number(currentInput) === 0) return;
  currentInput = currentInput.startsWith("-") ? currentInput.slice(1) : `-${currentInput}`;
  render();
}

function applyPercentage() {
  clearMessage();
  const value = Number(currentInput) / 100;
  const formatted = formatNumber(value);
  if (formatted === null) {
    showError("Result is out of range");
    return;
  }
  currentInput = formatted;
  render();
}

function deleteLastDigit() {
  clearMessage();
  if (waitingForOperand || justEvaluated) {
    currentInput = "0";
    waitingForOperand = false;
    justEvaluated = false;
    if (!pendingOperator) previousExpression = "";
  } else {
    currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : "0";
    if (currentInput === "-") currentInput = "0";
  }
  render();
}

function performAction(action) {
  switch (action) {
    case "clear":
      resetCalculator();
      break;
    case "delete":
      deleteLastDigit();
      break;
    case "decimal":
      inputDecimal();
      break;
    case "sign":
      changeSign();
      break;
    case "percent":
      applyPercentage();
      break;
    case "equals":
      evaluate();
      break;
  }
}

keypad.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.digit !== undefined) {
    inputDigit(button.dataset.digit);
  } else if (button.dataset.operator) {
    inputOperator(button.dataset.operator);
  } else if (button.dataset.action) {
    performAction(button.dataset.action);
  }
});

document.addEventListener("keydown", (event) => {
  if (/^\d$/.test(event.key)) {
    inputDigit(event.key);
  } else if (event.key === "." || event.key === ",") {
    inputDecimal();
  } else if (["+", "-", "*", "/"].includes(event.key)) {
    inputOperator(event.key);
  } else if (event.key === "Enter" || event.key === "=") {
    event.preventDefault();
    evaluate();
  } else if (event.key === "Backspace") {
    deleteLastDigit();
  } else if (event.key === "Escape") {
    resetCalculator();
  } else if (event.key === "%") {
    applyPercentage();
  }
});

render();
