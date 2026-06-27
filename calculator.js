// Simple calculator utility

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  // Bug: no check for division by zero
  return a / b;
}

function average(numbers) {
  // Bug: off-by-one — divides by length+1 instead of length
  const sum = numbers.reduce((acc, n) => acc + n, 0);
  return sum / (numbers.length + 1);
}

module.exports = { add, subtract, multiply, divide, average };
