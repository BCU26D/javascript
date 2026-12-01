/*************************************************/
    /*
        Funktioner
        Funktioner/metoder är ett sätt att gruppera
        kod/logik.
        För kunna återanvända kod i en applikation

        I JavaScript har vi 3 olika sätt att skapa
        funktioner på
        1. Function declarations
        2. Function expression
        3. Arrow functions
    */
/*************************************************/


/*************************************************/
// 1. Function declarations...
// Namngivna funktioner
/*************************************************/

// Detta fungerar tack vare JavaScript's hoistin teknik...

/*
writeToLog();
writeToLogWithArguments('Helena')

// Skapar en funktion som inte tar argument ().
function writeToLog(){
    // Här lägger vi logiken som ska utföras...
    console.log('writeToLog körs!');
}

writeToLog(); // här anropar vi funktionen och den körs
writeToLog(); // här anropar vi funktionen och den körs
writeToLog(); // här anropar vi funktionen och den körs
writeToLog(); // här anropar vi funktionen och den körs
writeToLog(); // här anropar vi funktionen och den körs
writeToLog(); // här anropar vi funktionen och den körs
writeToLog(); // här anropar vi funktionen och den körs

function writeToLogWithArguments(name){
    console.log('writeToLogWithArguments körs med följande argument:' + name);
}

writeToLogWithArguments('Michael');
writeToLogWithArguments('Nisse');
writeToLogWithArguments('Eva');

*/

/*************************************************/
    // 2. Function expression(anonyma funktioner)
/*************************************************/
/*
sum(2,5);

const sum = function(x,y){
    const value = x + y;
    console.log("Summan är: " + value);
}

console.log(sum);

const result = sum(10,5);
// console.log('Resultatet av sum(10,5) ', result);

*/

/*************************************************/
    // 3. Arrow functions pilfunktioner
/*************************************************/
// Skapar en variabel för att hanter filmer...
const movies = ['Avatar','Batman', 'the Bucket List'];
console.log(movies);

// function listMovies(){
//     return movies;
// }

console.log(listMovies());

// Arrow function...
const listMovies = () => {
    return movies;
};

const myMovies = listMovies();
console.log(myMovies);

const getMovie = (index) => {
    return movies[index];
};

console.log(getMovie(2));