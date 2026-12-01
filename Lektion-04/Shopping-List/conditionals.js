/*************************************************/
// Villkorshantering - vilken väg ska exekvering
// ta
/*************************************************/
/*  
    Truthy respektive Falsy...
    Truthy i JavaScript, vad är sant i språket
    Skiljt ifrån 0
    'Michael' - sträng som ej är tom är sann
    {} - objekt oavsett om det är tomt eller ej är sant
    []

    Falsy icke sant
    0
    ''
    undefined
    null
    NaN
*/
/*
console.log(Boolean(0));
console.log(Boolean(5));
console.log(Boolean(-5));
console.log(Boolean(undefined));
console.log(Boolean(null));
console.log(Boolean({}));
console.log(Boolean([]));
console.log(Boolean(''));
console.log(Boolean('Fantomen'));
console.log(Boolean(NaN));
*/
// if och else - else if

// if - kontrollera villkoret om det sant fortsätt i if kroppen
// annars gå till else kroppen av utrycket.

/*
const vehicle = undefined;

if(vehicle){ // Kolla om villkoret vehicle är sant
    console.log('Vehicle finns');
}else{ // Om inte går vi hit
    console.log('Jag tar en annan väg');
}
*/

const maxAge = 10;
const maxMileage = 100000;

if(maxAge >= 10){
    console.log('tyvärr den är för gammal för oss');
}else{
    console.log('Finemang den köper vi!');
}

// Båda villkoren måste vara sanna för att gå in i
// if kroppen
if( maxAge < 5 && maxMileage < 100000){
    console.log('Intressant');
}else{
    console.log('Inte intressant');
}

// Det räcker med att ett villkor är sant
console.log(maxAge);
if(maxAge < 15 || maxMileage < 100000){
    console.log('Intressant');
}else{
    console.log('Inte intressant');
}

// Ternery operator...
const result = maxAge < 15 ? '<h1>Intressant</h1>' : 'Inte intressant';