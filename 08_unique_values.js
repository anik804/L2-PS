const numbersWithDuplicates = [1, 2, 2, 3, 4, 4, 5, 6, 6, 7];

function getUniqueValues(arr) {
  return [...new Set(arr)];
}

function getUniqueValuesFilter(arr) {
    return arr.filter((value, index, self) => self.indexOf(value) === index);
}

const uniqueNumbers = getUniqueValues(numbersWithDuplicates);
console.log(uniqueNumbers);
