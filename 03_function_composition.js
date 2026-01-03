const square = (num) => num * num;
const double = (num) => num * 2;
const addFive = (num) => num + 5;

const composeFunctions = (num) => {
  return addFive(double(square(num)));
};

const inputNumber = 3;
const result = composeFunctions(inputNumber);

console.log(`Input: ${inputNumber}, Result: ${result}`);
