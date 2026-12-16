// let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// /**********************************************/
// // Concat()...

// const strings = ['nisse', 'trisse', 'kalle'];

// // Slå ihop två arrayer
// const concats = numbers.concat(strings);

// console.log(numbers);
// console.log(strings);
// console.log(concats);

// const vehicles = [
//   { id: 1, make: 'Volvo', model: 'XC60' },
//   { id: 1, make: 'Fiat', model: 'Uno' },
//   { id: 1, make: 'Ford', model: 'Fusion' },
// ];

// console.log(vehicles);

// const knas = vehicles.concat(concats);
// console.log(knas);
// /**********************************************/

// // Join()...
// /**********************************************/
// const joined = numbers.join(' ');
// console.log(joined);

// /**********************************************/

// Destructuring arrayer
/*
    Ett sätt att plocka isär en array(lista) ett objekt
    för att endast plocka ut det som är intressant eller viktigt
*/
// let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// // const a = numbers[0];
// // const b = numbers[5];
// // console.log(a, b);

// let [johan, michael] = numbers;
// console.log(johan, michael);
// [johan, michael] = [michael, johan];
// console.log(johan, michael);

// const [k, l, m] = [, 4, 25];
// console.log(k, l, m);

// Destructuring av objekt
// const vehicle = {
//   id: 1,
//   regNo: 'ABC123',
//   manufacturer: 'Volvo',
//   model: 'XC60',
//   //   accessories: ['Speed control', 'Navigator', 'Backseat heater', 'Sunroof'],
//   accessories: [
//     { name: 'Speed control', price: 10000 },
//     { name: 'Navigator', price: 5000 },
//     { name: 'Backseat heater', price: 2500 },
//     { name: 'Sunroof', price: 25000 },
//   ],
// };

// // const { regNo: registrationNumber, manufacturer } = vehicle;

// // console.log(registrationNumber, manufacturer);

// // const { model: type } = vehicle;
// // console.log(type);
// // const { model } = vehicle;
// // console.log(model);
// // const { manufacturer, model } = vehicle;
// // console.log(manufacturer, model);

// // const nisse = vehicle.model;
// // const make = vehicle.manufacturer;
// console.log(vehicle);
// const { model, accessories } = vehicle;
// console.log(model);
// console.log(accessories);

/**********************************************/
// Spread operatorn
let numbers = [5, 6, 7, 8, 9];
console.log(numbers);

let newNumbers = [1, 2, 3, 4, ...numbers];
console.log(newNumbers);

const copy = [...numbers];
console.log(copy);

const vehicle = {
  id: 1,
  regNo: 'ABC123',
  manufacturer: 'Volvo',
  model: 'XC60',
  //   accessories: ['Speed control', 'Navigator', 'Backseat heater', 'Sunroof'],
  accessories: [
    { name: 'Speed control', price: 10000 },
    { name: 'Navigator', price: 5000 },
    { name: 'Backseat heater', price: 2500 },
    { name: 'Sunroof', price: 25000 },
  ],
};

const car = { ...vehicle };
console.log('Copy of Vehicle', car);
