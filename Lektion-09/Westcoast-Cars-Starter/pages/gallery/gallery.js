const gallery = document.querySelector('#vehicles-gallery');

const initApp = () => {
  loadVehicles();
};

const loadVehicles = () => {
  const vehicleList = vehicles;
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
    addImageNavigationClickHandler(images, '../vehicle/vehicle-details.html');
  });
};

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

const createImage = (imageUrl, alt, id) => {
  const image = document.createElement('img');
  image.setAttribute('src', imageUrl);
  image.setAttribute('alt', alt);
  image.setAttribute('id', id);
  return image;
};

const addImageNavigationClickHandler = (images, url) => {
  images.map((image) => {
    const id = image.getAttribute('id');
    image.addEventListener('click', () => {
      location.href = `${url}?vehicleId=${id}`;
    });
  });
};

document.addEventListener('DOMContentLoaded', initApp);
