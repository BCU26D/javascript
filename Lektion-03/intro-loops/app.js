const vehicles = [];
vehicles.push({manufacturer:'Fiat', model:'Uno',modelYear: 2002}) // 0
vehicles.push({manufacturer:'Volvo', model:'XC60',modelYear: 2017}) // 1
vehicles.push({manufacturer:'Kia', model:'Ceed',modelYear: 2018}) // 2
vehicles.push({manufacturer:'Kia', model:'EV6',modelYear: 2022}) // 3
vehicles.push({manufacturer:'Ford', model:'Fiesta',modelYear: 2014}) // 4

console.log(vehicles);

/*  Iterationer / loopa igenom data */
// Stega igenom en lista element för element

/* 3 olika sätt att stega igenom en array/lista */
// 1. Klassikern finns i alla pragramspråk (for i loopen)
// 2. for of loopen väldigt vanligt i Angular och Vue
// 3. forEach loopen

// 1. Klassikern...
// i = 0 -> loopen
// Vi gör något i loopen
// i räknas upp med 1
// loopen tittar på om villkoret i < vehicles.length är sann
// Gå in i loopen igen
// i++ = i = i + 1;

/*
for(let i = 0;i < vehicles.length;i++){
    // console.log('i=' + i);
    console.log(vehicles[i]);
}
*/

// 2. Den lite moderna och enklare loopen...
/*
for(let car of vehicles){
    console.log(car);
}
*/

// 3. forEach loopen => funktion för att utföra arbetet
// Callback med en anonym funktion
vehicles.forEach(function(car){
    // console.log("Index:" + index);
    console.log(car.manufacturer);
    console.log(car.model);
    console.log(car.modelYear);
})

// Callback med en arrow funktion
vehicles.forEach((car,index) =>{
    // console.log("Index:" + index);
    console.log(car);
})