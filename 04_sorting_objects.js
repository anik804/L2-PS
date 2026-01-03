const cars = [
  { make: "Toyota", model: "Corolla", year: 2015 },
  { make: "Honda", model: "Civic", year: 2012 },
  { make: "Ford", model: "Mustang", year: 2018 },
  { make: "Chevrolet", model: "Camaro", year: 2010 }
];

function sortCarsByYear(carsArray) {
  return carsArray.slice().sort((a, b) => a.year - b.year);
}

const sortedCars = sortCarsByYear(cars);
console.log(sortedCars);
