// ES6 klasser...
// Syntactic sugar

class Car {
  constructor(manufacturer) {
    // Egenskaper
    this.manufacturer = manufacturer;
    this.model = '';
    this.modelYear;
    this.mileage;
  }

  // Metoder
  getVehicleInfo() {
    return `${this.manufacturer} ${this.model}`;
  }
}

// ExtendedCar ärver allt som Car har och kan
class ExtendedCar extends Car {
  constructor(make, color, doors) {
    super(make);
    this.color = color;
    this.doors = doors;
  }

  // Metoder
  getVehicleInfo() {
    return `${this.manufacturer} ${this.model} ${this.color}`;
  }
}

const mercedes = new ExtendedCar('Mercedes', 'Vit', 4);
mercedes.model = 'S200';
console.log(mercedes);
console.log(mercedes.getVehicleInfo());

// const kia = new Car('KIA');
// kia.model = 'EV6';
// kia.modelYear = 2021;
// kia.mileage = 65000;
// console.log(kia);
// console.log(kia.getVehicleInfo());
