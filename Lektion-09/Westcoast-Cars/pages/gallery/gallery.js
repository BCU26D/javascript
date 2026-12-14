import {
  createPageHeader,
  createCard,
  createSpan,
  createImage,
  addImageNavigationClickHandler,
} from '../../scripts/dom.js';

import { listAllVehicles } from '../../data/vehicles.js';

const gallery = document.querySelector('#vehicles-gallery');
const main = document.querySelector('main');

const initApp = () => {
  const pageHeader = createPageHeader(
    'Våra aktuella bilar',
    'h1',
    'page-title center mt-3 center-text',
  );

  // main.prepend(pageHeader);
  main.insertAdjacentElement('beforebegin', pageHeader);
  displayVehicles(listAllVehicles());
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
    addImageNavigationClickHandler(images, '../vehicle/vehicle-details.html');
  });
};

document.addEventListener('DOMContentLoaded', initApp);
