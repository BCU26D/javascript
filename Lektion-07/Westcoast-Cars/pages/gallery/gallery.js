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
  console.log(vehicles);

  // Skapa ett ul element
  //   const ul = document.createElement('ul');

  // För varje bil i vehicles
  //   for (let vehicle of vehicles) {
  //     // Skapa ett li element
  //     const li = document.createElement('li');
  //     li.textContent = vehicle.manufacturer;
  //     //   placera li elementet i ul elementet
  //     ul.appendChild(li);
  //   }

  // Här är funktionen för att skapa ett Card
  const createCard = () => {
    const card = document.createElement('section');
    card.classList.add('card');
    return card;
  };

  const createSpan = (text, className) => {
    const span = document.createElement('span');
    span.textContent = text;
    span.classList.add(className);
    return span;
  };

  vehicles.map((vehicle) => {
    // Vi ska skapa ett sk Card...
    const card = createCard();

    //   Vi ska skapa textinformation om bilen
    const info = createSpan(
      `${vehicle.manufacturer} ${vehicle.model}`,
      'image-info',
    );

    //   Lägg till info till vårt card
    card.appendChild(info);

    //   Lägg till vårt nya card till vårt gallery
    gallery.appendChild(card);
  });
};

document.addEventListener('DOMContentLoaded', initApp);
