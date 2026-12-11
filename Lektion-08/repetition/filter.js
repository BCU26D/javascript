/*********************************************/
// Array.filter()
/*********************************************/
/*
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let evenNumbers = [];
// Plocka ut alla jämna tal
// Det gamla hederliga sättet.
numbers.forEach((number) => {
  if (number % 2 === 0) {
    evenNumbers.push(number);
  }
});

// numbers.forEach(function (number) {
//   if (number % 2 === 0) {
//     evenNumbers.push(number);
//   }
// });

for (let n of evenNumbers) {
  console.log(n);
}

// Det moderna sättet genom att använda
// JavaScript Array.filter()
// Array.filter(predicate(filter,function))
evenNumbers = numbers.filter((x) => x % 2 === 0);
console.log('After filter function()');
console.log(evenNumbers);
*/

// Filtrera baserat på egenskaper i ett objekt.
console.log(vehicles);
const mercedes = vehicles.filter(
  (vehicle) => vehicle.manufacturer.toLowerCase() === 'mercedes',
);
console.log(mercedes);

const nice = vehicles.filter(
  (y) =>
    y.mileage <= 50000 || y.manufacturer === 'mercedes' || y.modelYear < 2016,
);

console.log('filter function()');
console.log(nice);

const good = [];
vehicles.forEach((x) => {
  if (x.mileage <= 50000) {
    good.push(x);
  }
});

console.log('Good');
console.log(good);
