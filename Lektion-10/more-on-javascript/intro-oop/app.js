// Detta har vi gjort flera gånger
// Object literal...
// Anonyma objekt...
// const person = {
//   firstName: 'Michael',
//   lastName: 'Gustavsson',
// };

// console.log(person);

// const anotherPerson = {
//   firstName: 'Nils',
//   lastName: 'Nilsson',
//   age: 50,
// };

// console.log(anotherPerson);

// Constructor function...
function Vehicle(manufacturer) {
  // Definiera egenskaper
  this.make = manufacturer;
  this.model = '';
  this.modelYear;
  this.mileage;

  // Definiera metoder(funktionalitet)
  this.getVehicleInfo = function () {
    return `${this.make} ${this.model}`;
  };
}

const volvo = new Vehicle('Volvo');
volvo.model = 'V40';
volvo.modelYear = 2017;
volvo.mileage = 100000;

console.log(volvo.getVehicleInfo());

const ford = new Vehicle('Ford');
ford.model = 'Fusion';
ford.modelYear = 2002;
ford.mileage = 2500000;
console.log(ford);

const newVehicle = new Vehicle(
  'kommer ifrån formulärets inmatningsfält för tillverkare',
);
newVehicle.model = 'Något fält i dom';

// Skicka till databas
