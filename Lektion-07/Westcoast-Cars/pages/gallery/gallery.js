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
    const card = createCard();
    const info = createSpan(
      `${vehicle.manufacturer} ${vehicle.model}`,
      'image-info',
    );
    const image = createImage(vehicle.imageUrl, vehicle.model, vehicle.id);
    card.appendChild(image);
    card.appendChild(info);
    gallery.appendChild(card);

    const images = Array.from(document.querySelectorAll('.card img'));
    // Skapa en klickhantering för varje bild
    addImageNavigationClickHandler(images, '../vehicle/vehicle-details.html');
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
const createImage = (imageUrl, alt, id) => {
  const image = document.createElement('img');
  image.setAttribute('src', imageUrl);
  image.setAttribute('alt', alt);
  //   image.setAttribute('data-id', id);
  image.setAttribute('id', id);
  return image;
};

// Lägg till en klickhändelse för varje bild...
const addImageNavigationClickHandler = (images, url) => {
  //   images.forEach((image) => {});
  images.map((image) => {
    //   Steg 1. Hämta ut id ifrån bilden
    const id = image.getAttribute('id');
    //   Lägg till en klickhändelse på bilden
    image.addEventListener('click', () => {
      // Navigera till en ny sida
      location.href = `${url}?vehicleId=${id}`;
      // vehicle-details.html?vehicleId=1
    });
  });
};

document.addEventListener('DOMContentLoaded', initApp);
