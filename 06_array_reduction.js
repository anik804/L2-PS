const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function sumEvenNumbers(nums) {
  return nums.reduce((acc, current) => {
    if (current % 2 === 0) {
      return acc + current;
    }
    return acc;
  }, 0);
}

const result = sumEvenNumbers(numbers);
console.log(`Sum of even numbers: ${result}`);
