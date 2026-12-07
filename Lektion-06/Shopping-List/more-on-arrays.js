// filter som arbetar på arrayer...
// Filtret skapar ny array med endast det filtrerade resultatet.

// const vehicles = ['Volvo', 'Kia', 'Mercedes', 'Zeekr', 'Fiat', 'BMW'];

// const result = vehicles.filter((x) => {
//   return x !== 'Volvo';
// });

// console.log(result);
// console.log(vehicles);

const gallery = [
  {
    id: 1,
    registrationNumber: 'ABC123',
    manufacturer: 'Chevrolet',
    model: 'Corvette',
    modelYear: '2015',
    imageUrl:
      'https://res.cloudinary.com/softtech-dev/image/upload/v1771144614/jersnav-corvette-7100524_lnd9au.jpg',
    mileage: 125000,
    value: 175000,
    description:
      'Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.',
  },
  {
    id: 2,
    registrationNumber: 'DEF345',
    manufacturer: 'Ford',
    model: 'Mustang',
    modelYear: '2017',
    imageUrl:
      'https://res.cloudinary.com/softtech-dev/image/upload/v1744229052/car2_ljnqt8.jpg',
    mileage: 48500,
    value: 175000,
    description:
      'Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.',
  },
  {
    id: 3,
    registrationNumber: 'GHI678',
    manufacturer: 'Porsche',
    model: 'Alpine',
    modelYear: '1967',
    imageUrl:
      'https://res.cloudinary.com/softtech-dev/image/upload/v1769077570/car3_mbq58x.jpg',
    mileage: 89000,
    value: 175000,
    description:
      'Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.',
  },
  {
    id: 4,
    registrationNumber: 'JKL901',
    manufacturer: 'Mercedes',
    model: 'S500',
    modelYear: '2019',
    imageUrl:
      'https://res.cloudinary.com/softtech-dev/image/upload/v1769077612/car4_yv1ppv.jpg',
    mileage: 101000,
    value: 175000,
    description:
      'Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.',
  },
  {
    id: 5,
    registrationNumber: 'MNO902',
    manufacturer: 'Mercedes',
    model: 'AMG',
    modelYear: '2014',
    imageUrl:
      'https://res.cloudinary.com/softtech-dev/image/upload/v1769077641/car5_biptbu.jpg',
    mileage: 178000,
    value: 175000,
    description:
      'Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.',
  },
];

console.log(gallery);
let result = gallery.filter((v) => v.manufacturer !== 'Mercedes');
console.log(result);

console.log(parseInt(gallery.at(1).modelYear));
result = gallery.filter((v) => parseInt(v.modelYear) <= 2015);
console.log(result);
