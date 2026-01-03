function isLeapYear(year) {
  if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    return true;
  }
  return false;
}

const yearToCheck = 2024;
if (isLeapYear(yearToCheck)) {
    console.log(`${yearToCheck} is a leap year. Happy New Year!`);
} else {
    console.log(`${yearToCheck} is not a leap year.`);
}

console.log(`2023 is leap year: ${isLeapYear(2023)}`);
console.log(`2000 is leap year: ${isLeapYear(2000)}`);
console.log(`1900 is leap year: ${isLeapYear(1900)}`);
