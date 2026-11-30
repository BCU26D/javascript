/*
    Array är en grundläggande datatyp i JavaScript
    Lagra information sekventiellt, varje informationsdel
    kallas för element
    Vi kan precis vad vi vill i en Array
*/

/*
// Vi skapar en array med 9 element
const numbers = [1,2,3,4,5,6,7,8,9];
console.log(numbers);

const emptyList = [];
console.log(emptyList);

// Grundläggande egenskaper
console.log(numbers.length);

// Arbeta med en array...
console.log(numbers[0]);
console.log(numbers[1]);
// Plocka sista elementet
console.log(numbers[numbers.length - 1]);
console.log(numbers.at(-1));

// Lägga till ett nytt element i vår array
// push
numbers.push(10);
numbers.push(155);
console.log(numbers);

const mixedArray = [1,true,'Fantomen',{id:1,productName:'Gel 27'}];
console.log(mixedArray);

console.log(numbers[2]);
numbers[2] = 12;
console.log(numbers);
*/

const vehicleNames = [];
vehicleNames.push('Fiat');
vehicleNames.push('Volvo');
vehicleNames.push('Kia');

console.log(vehicleNames);

const vehicles = [];
vehicles.push({manufacturer:'Fiat', model:'Uno',modelYear: 2002})
vehicles.push({manufacturer:'Volvo', model:'XC60',modelYear: 2017})

console.log(vehicles);

const firstVehicle = vehicles[0];
console.log(firstVehicle);
console.log(vehicles);

// Tar bort sista elementet och returnerar det!
// const vehicle = vehicles.pop()
// console.log(vehicle);
// console.log(vehicles);

// Tar bort första elementet och returnerar det!
// const vehicle = vehicles.shift();
// console.log(vehicle);
// console.log(vehicles);

// Sorterar listan...
console.log(vehicles.reverse());
