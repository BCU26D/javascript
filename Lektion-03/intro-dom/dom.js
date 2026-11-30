/************************************************/
// Introduktion till DOM
/************************************************/
/*
console.log(window)
console.log(document); // root elementet...
const htmlHeader = document.head;
console.log(htmlHeader);
console.log(document.head.children);
console.log(document.head.children[0]);
console.log(document.head.children[2]);
console.log(document.head.children[document.head.children.length - 1]);
console.log(document.head.children[3]);

// Manipulering, ändrat titel ifrån Document till Intro till DOM
document.head.children[3].innerText = "Intro till DOM";

console.log(document.links.length);
console.log(document.links[0]);
console.log(document.links[0].innerText);
console.log(document.links[0].href = 'https://aftonbladet.se');
console.log(document.links[0].innerText="Aftonbladet");

document.body.innerHTML = '<h1>Michael was here 🥳</h1>'
*/

/* Lokalisera ett html element i DOM */
/*
    1. Via elementets tagnamn
    2. Via elementets id
    3. Via elements klassnamn

    Det gamla sättet...
    4. Via getElementById(id)
*/

// Lokalisera h1 elementet via tagnamnet
const header = document.querySelector('h1');
header.innerText = "DOM is Amazing";
header.style.color = "#ff00ff";
header.style.fontFamily = 'Verdana';
header.style.backgroundColor = '#ffff00';
header.style.border = 'solid 2px orange';
header.style.padding = '2rem';
header.style.borderRadius = '4rem';
header.style.textAlign = 'center';
header.classList.add('page-title');

const firstParagraph = document.querySelector('#start');
firstParagraph.style.margin = '1rem 0 3rem 0';
firstParagraph.style.fontFamily = "Helvetica";
firstParagraph.style.borderBottom = "solid 3px orange"

const secondParagraph = document.querySelector('.demo');
secondParagraph.style.marginBottom = '4rem';
secondParagraph.style.fontSize = '1.4rem'

// Vi skapar knappen i minnet...
const button = document.createElement('button');
button.style.fontFamily = 'Verdana';
button.style.fontWeight = 600;
button.style.background = '#024a0a';
button.style.color = 'white';
button.innerText = "Klicka på mig!";
button.style.padding = '2rem';
button.style.marginTop = '2rem';
button.style.border = 'none';
button.style.borderRadius = '20rem'
// Vi placerar knappen i dokument där vi vill ha den...
document.body.appendChild(button);

console.log(document.links);