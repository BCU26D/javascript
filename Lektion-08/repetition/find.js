/**************************************/
// Array.find()
/**************************************/
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

numbers.forEach((number) => {
  if (number === 5) {
    console.log(number);
  }
});

const foundNumber = numbers.find((number) => number === 7);
console.log(foundNumber);

const vehicle = vehicles.find((v) => v.registrationNumber === 'DEF345');
console.log(vehicle);
