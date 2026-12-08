// Hämta in elementet som vi ska manipulera
const gallery = document.querySelector('#vehicles-gallery');

const initApp = () => {
  loadVehicles();
};

const loadVehicles = () => {
  // Steg 1. Läs in alla bilar ifrån den externa filen vehicles.js
  const vehicleList = vehicles;
  // Steg 2. Skicka listan med bilar till funktioner displayVehicles
  displayVehicles(vehicleList);
};

const displayVehicles = (vehicles) => {
  vehicles.map((vehicle) => {
    // Vi ska skapa ett sk Card...
    const card = createCard();
    //   Vi ska skapa textinformation om bilen
    const info = createSpan(
      `${vehicle.manufacturer} ${vehicle.model}`,
      'image-info',
    );
    //   Skapa bilden
    const image = createImage(vehicle.imageUrl, vehicle.model);
    //   Lägg till bilden till vårt card
    card.appendChild(image);
    //   Lägg till info till vårt card
    card.appendChild(info);
    //   Lägg till vårt nya card till vårt gallery
    gallery.appendChild(card);
  });
};

// Här är funktionen för att skapa ett Card
const createCard = () => {
  const card = document.createElement('section');
  card.classList.add('card');
  return card;
};

// Funktion för att skapa texten för tillverkare och modell
const createSpan = (text, className) => {
  const span = document.createElement('span');
  span.textContent = text;
  span.classList.add(className);
  return span;
};

// Funktion för att lägga till en bild på bilen
const createImage = (imageUrl, alt) => {
  const image = document.createElement('img');
  image.setAttribute('src', imageUrl);
  image.setAttribute('alt', alt);
  return image;
};

document.addEventListener('DOMContentLoaded', initApp);
